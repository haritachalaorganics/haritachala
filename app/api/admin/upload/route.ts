import { NextRequest, NextResponse } from 'next/server';
import { getSessionToken, verifySessionToken } from '@/lib/auth';
import { writeFileSync, mkdirSync } from 'fs';
import { join } from 'path';
import { handleUpload, type HandleUploadBody } from '@vercel/blob/client';


async function assertAuth() {
  const token = await getSessionToken();
  if (!token || !verifySessionToken(token)) return false;
  return true;
}

function slugify(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '_')
    .replace(/[^a-z0-9_]/g, '');
}

// Keep in sync with MAX_IMAGE_MB in app/admin/dashboard/ProductManager.tsx.
// Small limit keeps the Vercel Blob store well inside its storage quota.
const MAX_FILE_SIZE = 2 * 1024 * 1024; // 2 MB

// GET → tells the admin UI which upload strategy to use.
//   'blob'  : upload straight from the browser to Vercel Blob (production)
//   'local' : POST the files to this route, which writes them to /public (dev only)
export async function GET() {
  if (!(await assertAuth())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  return NextResponse.json({ mode: process.env.BLOB_READ_WRITE_TOKEN ? 'blob' : 'local' });
}

/**
 * Client-upload token endpoint for Vercel Blob.
 *
 * Images must NOT be proxied through this serverless function: Vercel rejects
 * request bodies over 4.5 MB (413 FUNCTION_PAYLOAD_TOO_LARGE) before our code
 * runs. Instead the browser uploads directly to Blob storage and only asks us
 * (JSON, tiny) for a short-lived token, which we issue to logged-in admins only.
 */
async function handleBlobTokenRequest(req: NextRequest) {
  let body: HandleUploadBody;
  try {
    body = (await req.json()) as HandleUploadBody;
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
  }

  try {
    const result = await handleUpload({
      body,
      request: req,
      onBeforeGenerateToken: async (pathname) => {
        // Runs in the browser's same-origin request, so the admin cookie is present.
        if (!(await assertAuth())) throw new Error('Unauthorized');
        if (!pathname.startsWith('product_images/') || pathname.includes('..')) {
          throw new Error('Invalid upload path');
        }
        return {
          allowedContentTypes: ['image/*'],
          maximumSizeInBytes: MAX_FILE_SIZE,
          addRandomSuffix: false,
          allowOverwrite: true, // re-uploading the same filename replaces it instead of failing
        };
      },
    });
    return NextResponse.json(result);
  } catch (e) {
    const message = e instanceof Error ? e.message : 'Upload token error';
    console.error('[upload] token error:', e);
    return NextResponse.json(
      { error: message },
      { status: message === 'Unauthorized' ? 401 : 400 },
    );
  }
}

export async function POST(req: NextRequest) {
  // JSON body → Vercel Blob client-upload handshake (production path)
  if (req.headers.get('content-type')?.includes('application/json')) {
    return handleBlobTokenRequest(req);
  }

  if (!(await assertAuth())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  let formData: FormData;
  try {
    formData = await req.formData();
  } catch {
    return NextResponse.json({ error: 'Invalid form data' }, { status: 400 });
  }

  const productName = formData.get('productName') as string | null;
  const files = formData.getAll('files') as File[];

  if (!productName?.trim()) {
    return NextResponse.json({ error: 'Missing productName' }, { status: 400 });
  }
  if (files.length === 0) {
    return NextResponse.json({ error: 'No files provided' }, { status: 400 });
  }

  for (const file of files) {
    if (!file.type.startsWith('image/')) {
      return NextResponse.json({ error: `File "${file.name}" is not an image` }, { status: 400 });
    }
    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json({ error: `File "${file.name}" is over the 2 MB limit. Please resize it (about 2000 px wide) and try again` }, { status: 400 });
    }
  }

  const slug = slugify(productName) || 'unnamed';
  const uploadedPaths: string[] = [];

  if (process.env.BLOB_READ_WRITE_TOKEN) {
    try {
      const { put } = await import('@vercel/blob');
      for (const file of files) {
        const arrayBuffer = await file.arrayBuffer();
        const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
        const blob = await put(`product_images/${slug}/${safeName}`, Buffer.from(arrayBuffer), {
          access: 'public',
          contentType: file.type,
          addRandomSuffix: false,
          allowOverwrite: true,
        });
        uploadedPaths.push(blob.url);
      }
      return NextResponse.json({ paths: uploadedPaths });
    } catch (e) {
      console.error('[upload] blob write failed:', e);
      return NextResponse.json({ error: 'Upload to blob storage failed' }, { status: 500 });
    }
  }

  if (process.env.NODE_ENV === 'development') {
    const dir = join(
      process.cwd(),
      'public',
      'images',
      'pages',
      'india',
      'product_images',
      slug,
    );
    try {
      mkdirSync(dir, { recursive: true });
    } catch (e) {
      return NextResponse.json({ error: `Could not create directory: ${e}` }, { status: 500 });
    }

    for (const file of files) {
      const arrayBuffer = await file.arrayBuffer();
      const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
      writeFileSync(join(dir, safeName), Buffer.from(arrayBuffer));
      uploadedPaths.push(`/images/pages/india/product_images/${slug}/${safeName}`);
    }
    return NextResponse.json({ paths: uploadedPaths });
  }

  return NextResponse.json(
    { error: 'No storage configured. Set BLOB_READ_WRITE_TOKEN for production uploads.' },
    { status: 500 },
  );
}

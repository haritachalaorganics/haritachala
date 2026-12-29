/** WhatsApp chat link for a number written any way: wa.me takes country code + digits only. */
export const whatsappLink = (phoneNumber: string) => `https://wa.me/${phoneNumber.replace(/\D/g, '')}`;

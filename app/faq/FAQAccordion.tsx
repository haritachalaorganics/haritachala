'use client';

import { useState } from 'react';
import { IoChevronDown } from 'react-icons/io5';
import SlideUp from '@/components/animations/SlideUp';
import Stagger from '@/components/animations/Stagger';
import StaggerItem from '@/components/animations/StaggerItem';
import FadeIn from '@/components/animations/FadeIn';
import { whatsappLink } from '@/lib/whatsapp';

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQAccordionProps {
  faqs: FAQItem[];
}

// A number written with its country code, e.g. +1 (945) 289-0980. The capture group keeps it in split().
const PHONE_NUMBER = /(\+\d[\d\s().-]{8,}\d)/;

export default function FAQAccordion({ faqs }: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="w-full bg-[var(--background-purple)] py-12 md:py-16 lg:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <SlideUp>
          <h2 className="afacad-regular text-2xl md:text-3xl lg:text-4xl text-white text-center mb-8 md:mb-12">
            You Have Questions? We Have Answers.
          </h2>
        </SlideUp>

        {/* FAQ Items */}
        <Stagger className="space-y-4" staggerDelay={0.1}>
          {faqs.map((faq, index) => (
            <StaggerItem key={index}>
              <div
                className="bg-white rounded-lg shadow-sm overflow-hidden transition-all duration-200 hover:shadow-md"
              >
              {/* Question Button */}
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-4 md:px-8 md:py-5 flex justify-between items-center text-left focus:outline-none focus:ring-2 focus:ring-[var(--foreground-purple)] focus:ring-opacity-50"
                aria-expanded={openIndex === index}
                aria-controls={`faq-answer-${index}`}
              >
                <span className="afacad-regular text-base md:text-lg lg:text-xl text-[var(--foreground-purple)] pr-4 text-left sm:text-center md:text-center lg:text-left">
                  {faq.question}
                </span>
                <IoChevronDown
                  className={`flex-shrink-0 w-5 h-5 md:w-6 md:h-6 text-[var(--foreground-purple)] transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {/* Answer */}
              <div
                id={`faq-answer-${index}`}
                className={`transition-all duration-300 ease-in-out ${
                  openIndex === index
                    ? 'max-h-[2000px] opacity-100 overflow-auto'
                    : 'max-h-0 opacity-0 overflow-hidden'
                }`}
                role="region"
                aria-labelledby={`faq-question-${index}`}
              >
                <div className="px-6 py-6 md:px-8 md:py-8">
                  <div className="rubik-light text-base md:text-lg text-[var(--foreground-purple)] leading-relaxed text-center sm:text-center md:text-center lg:text-left">
                    {faq.answer
                      .split(/\r?\n\s*\r?\n/) // split on blank lines
                      .map((para, i, arr) => (
                        <div key={i} className="m-0">
                          <p className="m-0">
                            {para.trim().split(PHONE_NUMBER).map((part, j) =>
                              j % 2 ? (
                                <a
                                  key={j}
                                  href={whatsappLink(part)}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  tabIndex={openIndex === index ? undefined : -1}
                                  className="whitespace-nowrap underline underline-offset-4 hover:opacity-70"
                                >
                                  {part}
                                </a>
                              ) : (
                                part
                              )
                            )}
                          </p>
                          {i < arr.length - 1 && <br />}
                        </div>
                      ))}
                  </div>
                </div>
              </div>
            </div>
          </StaggerItem>
          ))}
        </Stagger>

        
      </div>
    </section>
  );
}

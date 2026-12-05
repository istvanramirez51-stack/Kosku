import React, { useEffect, useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { useTheme } from 'next-themes';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import { FAQ_ITEMS } from '@/lib/constants';
import { cn } from '@/lib/utils';

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  date?: string;
}

export interface Faq1Props {
  badge?: string;
  title: React.ReactNode;
  faqs: FaqItem[];
  footerText?: string;
  footerLinkText?: string;
  footerLinkHref?: string;
  className?: string;
  isDark?: boolean;
}

// ✅ 1. Dihitung sekali saat modul dimuat — tidak pernah berubah
const FAQS: FaqItem[] = FAQ_ITEMS.map((item, index) => ({
  id: `faq-${index + 1}`,
  question: item.question,
  answer: item.answer,
}));

// ✅ 2. URL statis, tidak perlu dipanggil ulang setiap render
const WHATSAPP_URL = buildWhatsAppUrl();

// ✅ 3. React.memo — skip re-render jika isDark / faqs tidak berubah
export const Faq1 = React.memo(function Faq1({
  badge,
  title,
  faqs,
  className,
  isDark = false,
}: Faq1Props) {
  return (
    <div className={cn('mx-auto w-full max-w-4xl px-2 py-2 font-sans sm:px-4 sm:py-4', className)}>
      <div className="mb-7 flex flex-col items-center text-center sm:mb-10">
        {badge && (
          <span
            style={{
              backgroundColor: isDark
                ? 'rgba(255, 255, 255, 0.08)'
                : 'rgba(0, 0, 0, 0.06)',
              color: isDark ? '#f4f4f5' : '#18181b',
            }}
            className="mb-3 inline-flex items-center rounded-full px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider sm:mb-4 sm:text-xs"
          >
            {badge}
          </span>
        )}
        <h2
          style={{ color: isDark ? '#ffffff' : '#09090b' }}
          className="max-w-2xl text-2xl font-black leading-tight tracking-[-0.03em] sm:text-3xl md:text-5xl md:leading-[1.08]"
        >
          {title}
        </h2>
      </div>

      <Accordion className="flex w-full flex-col gap-2">
        {faqs.map((faq) => (
          <AccordionItem
            key={faq.id}
            value={faq.id}
            style={{
              backgroundColor: isDark
                ? 'rgba(255, 255, 255, 0.04)'
                : 'rgba(0, 0, 0, 0.035)',
            }}
            className="min-w-0 rounded-none border-none px-4 transition-colors duration-150 sm:px-6"
          >
            <AccordionTrigger
              style={{ color: isDark ? '#ffffff' : '#09090b' }}
              className="group flex w-full items-center justify-between gap-3 py-4 text-left hover:no-underline sm:py-5 [&_[data-slot=accordion-trigger-icon]]:!hidden"
            >
              <span
                style={{ color: isDark ? '#ffffff' : '#09090b' }}
                className="min-w-0 flex-1 text-left text-sm font-bold leading-snug tracking-tight sm:text-base md:text-lg"
              >
                {faq.question}
              </span>
              <div
                style={{
                  color: isDark
                    ? 'rgba(255, 255, 255, 0.65)'
                    : 'rgba(9, 9, 11, 0.6)',
                }}
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-sm"
              >
                <Plus className="block h-4 w-4 group-aria-expanded:hidden" aria-hidden="true" />
                <Minus className="hidden h-4 w-4 group-aria-expanded:block" aria-hidden="true" />
              </div>
            </AccordionTrigger>
            <AccordionContent className="pt-0 pb-4 sm:pb-5">
              <p
                style={{
                  color: isDark
                    ? 'rgba(255, 255, 255, 0.78)'
                    : 'rgba(24, 24, 27, 0.78)',
                }}
                className="text-sm font-normal leading-relaxed md:text-base"
              >
                {faq.answer}
              </p>
              {faq.date && (
                <div
                  style={{
                    color: isDark
                      ? 'rgba(255, 255, 255, 0.55)'
                      : 'rgba(24, 24, 27, 0.55)',
                  }}
                  className="mt-3 text-xs font-medium sm:text-sm"
                >
                  {faq.date}
                </div>
              )}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
});

export default function FAQSection() {
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = mounted && resolvedTheme === 'dark';

  return (
    <section
      id="faq"
      style={{
        backgroundColor: isDark ? '#0b0c0e' : '#ffffff',
        color: isDark ? '#ffffff' : '#09090b',
      }}
      className="scroll-mt-20 overflow-x-clip font-sans transition-colors duration-150"
    >
      <div className="mx-auto max-w-4xl px-3.5 py-10 sm:px-4 sm:py-14">
        <div className="mb-5 text-center sm:mb-6">
          <p
            style={{
              color: isDark
                ? 'rgba(255, 255, 255, 0.72)'
                : 'rgba(24, 24, 27, 0.7)',
            }}
            className="text-sm font-normal md:text-base"
          >
            Belum menemukan jawabannya? Chat admin via{' '}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat admin via WhatsApp (buka di tab baru)"
              style={{ color: isDark ? '#60a5fa' : undefined }}
              className="inline-block rounded-sm py-0.5 font-bold text-primary underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              WhatsApp
            </a>{' '}
            kapan saja.
          </p>
        </div>

        {/* ✅ FAQS adalah konstanta — referensinya tidak pernah berubah,
            sehingga React.memo pada Faq1 bisa benar-benar skip re-render */}
        <Faq1
          badge="FAQ"
          title="Pertanyaan Umum"
          faqs={FAQS}
          isDark={isDark}
        />
      </div>
    </section>
  );
}
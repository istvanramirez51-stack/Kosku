import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { useTheme } from 'next-themes';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import { InteractiveHoverButton } from '@/components/ui/interactive-hover-button';

function getInitialDarkState(): boolean {
  if (typeof document === 'undefined') return true;
  return document.documentElement.classList.contains('dark');
}

export default function StickyBottomBar() {
  const { resolvedTheme, theme } = useTheme();
  const [isDark, setIsDark] = useState<boolean>(getInitialDarkState);

  useEffect(() => {
    if (resolvedTheme === 'dark' || resolvedTheme === 'light') {
      setIsDark(resolvedTheme === 'dark');
      return;
    }
    if (theme === 'dark' || theme === 'light') {
      setIsDark(theme === 'dark');
      return;
    }
    setIsDark(document.documentElement.classList.contains('dark'));
  }, [resolvedTheme, theme]);

  return (
    <motion.div
      initial={{ y: 72, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.3, delay: 0.4, ease: 'easeOut' }}
      style={{
        backgroundColor: isDark
          ? 'rgba(11, 12, 14, 0.92)'
          : 'rgba(255, 255, 255, 0.92)',
        borderColor: isDark
          ? 'rgba(255, 255, 255, 0.12)'
          : 'rgba(0, 0, 0, 0.08)',
        color: isDark ? '#ffffff' : '#09090b',
        backgroundImage: `
          radial-gradient(ellipse at 10% 0%, rgba(37,99,235,0.08), transparent 65%),
          radial-gradient(ellipse at 90% 100%, rgba(147,197,253,0.12), transparent 65%)
        `,
      }}
      className="fixed inset-x-0 bottom-0 z-40 border-t px-4 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] backdrop-blur-xl md:hidden"
    >
      <div className="mx-auto flex max-w-md items-center gap-2">
        {/* WhatsApp Button */}
        <InteractiveHoverButton
          type="button"
          onClick={() =>
            window.open(
              buildWhatsAppUrl(),
              '_blank',
              'noopener,noreferrer'
            )
          }
          aria-label="Chat WhatsApp (buka di tab baru)"
          className="h-10 min-h-10 flex-1 rounded-full px-3 py-0 text-xs font-medium"
        >
          <span className="inline-flex items-center justify-center gap-1.5">
            <MessageCircle
              className="h-3.5 w-3.5"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <span>Chat WhatsApp</span>
          </span>
        </InteractiveHoverButton>

        {/* Katalog Button */}
        <InteractiveHoverButton
          type="button"
          onClick={() => {
            document
              .getElementById('katalog')
              ?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="h-10 min-h-10 flex-1 rounded-full px-3 py-0 text-xs font-medium"
        >
          Lihat Katalog
        </InteractiveHoverButton>
      </div>
    </motion.div>
  );
}
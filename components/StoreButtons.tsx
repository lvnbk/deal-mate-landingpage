'use client';

import { useState } from 'react';
import { site } from '@/lib/site';

function AppleIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
      <path d="M16.36 12.6c-.02-2.2 1.8-3.26 1.88-3.31-1.02-1.5-2.62-1.7-3.19-1.72-1.36-.14-2.65.8-3.34.8-.69 0-1.75-.78-2.88-.76-1.48.02-2.85.86-3.61 2.19-1.54 2.67-.39 6.62 1.11 8.79.73 1.06 1.6 2.25 2.74 2.2 1.1-.04 1.52-.71 2.85-.71 1.33 0 1.7.71 2.86.69 1.18-.02 1.93-1.08 2.65-2.14.84-1.23 1.19-2.42 1.2-2.48-.03-.01-2.3-.88-2.32-3.5ZM14.19 5.8c.6-.73 1.01-1.75.9-2.76-.87.04-1.92.58-2.54 1.31-.56.64-1.05 1.68-.92 2.66.97.08 1.96-.49 2.56-1.21Z" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M3.6 2.3c-.3.24-.5.62-.5 1.13v17.14c0 .5.2.89.5 1.12l.09.07L13.5 12l-9.8-9.77-.1.07Z" opacity=".8" />
      <path d="M17.1 15.5 13.5 12l3.6-3.5 4.3 2.44c1.23.7 1.23 1.83 0 2.53l-4.3 2.44Z" />
      <path d="M17.1 15.5 13.5 12 3.7 21.8c.4.32.98.34 1.63-.03l11.77-6.27Z" opacity=".9" />
      <path d="M17.1 8.5 5.33 2.23C4.68 1.86 4.1 1.88 3.7 2.2L13.5 12l3.6-3.5Z" opacity=".7" />
    </svg>
  );
}

type Variant = 'onLight' | 'onDark';

// Kiểu nút theo nền: onLight = nền trang sáng (nút tối), onDark = nền tối (nút sáng).
const buttonStyles: Record<Variant, string> = {
  onLight: 'bg-ink text-white hover:bg-black',
  onDark: 'bg-white text-ink hover:bg-white/90',
};

const subLabelStyles: Record<Variant, string> = {
  onLight: 'text-white/70',
  onDark: 'text-ink/50',
};

function StoreButton({
  variant,
  icon,
  store,
  href,
  onComingSoon,
}: {
  variant: Variant;
  icon: React.ReactNode;
  store: string;
  href: string;
  onComingSoon: (store: string) => void;
}) {
  const comingSoon = site.comingSoon;

  function handleClick() {
    if (comingSoon) {
      onComingSoon(store);
    } else {
      window.open(href, '_blank', 'noopener');
    }
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={comingSoon ? `${store} — sắp ra mắt` : `Tải trên ${store}`}
      className={`group relative flex items-center gap-3 rounded-2xl px-5 py-3 shadow-sm transition-all hover:-translate-y-0.5 ${buttonStyles[variant]}`}
    >
      {icon}
      <span className="text-left leading-tight">
        <span className={`block text-[11px] ${subLabelStyles[variant]}`}>
          {comingSoon ? 'Sắp có trên' : 'Tải trên'}
        </span>
        <span className="block text-base font-semibold">{store}</span>
      </span>
      {comingSoon && (
        <span className="absolute -right-2 -top-2 rounded-full bg-brand px-2 py-0.5 text-[10px] font-bold text-white shadow-sm">
          Sắp ra mắt
        </span>
      )}
    </button>
  );
}

export function StoreButtons({ className = '', variant = 'onLight' }: { className?: string; variant?: Variant }) {
  const [toast, setToast] = useState<string | null>(null);

  function handleComingSoon(store: string) {
    setToast(`Giá Tốt sắp có mặt trên ${store}. Cảm ơn bạn đã quan tâm! 🎉`);
    window.clearTimeout((handleComingSoon as any)._t);
    (handleComingSoon as any)._t = window.setTimeout(() => setToast(null), 3000);
  }

  return (
    <div className={className}>
      <div className="flex flex-col gap-3 sm:flex-row">
        <StoreButton
          variant={variant}
          icon={<AppleIcon />}
          store="App Store"
          href={site.appStoreUrl}
          onComingSoon={handleComingSoon}
        />
        <StoreButton
          variant={variant}
          icon={<PlayIcon />}
          store="Google Play"
          href={site.playStoreUrl}
          onComingSoon={handleComingSoon}
        />
      </div>

      {toast && (
        <div
          role="status"
          className="mt-3 inline-flex animate-fade-up items-center gap-2 rounded-xl border border-line bg-white px-4 py-2 text-sm font-medium text-ink shadow-md"
        >
          <span className="h-2 w-2 shrink-0 rounded-full bg-success" />
          {toast}
        </div>
      )}
    </div>
  );
}

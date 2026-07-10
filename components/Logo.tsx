import { site } from '@/lib/site';

export function Logo({ className = '' }: { className?: string }) {
  return (
    <a href="/" className={`flex items-center gap-2 ${className}`}>
      <span
        className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand text-white shadow-sm"
        aria-hidden
      >
        {/* Thẻ giá / price-tag */}
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path
            d="M11.5 2.5H19a2.5 2.5 0 0 1 2.5 2.5v7.5a2 2 0 0 1-.586 1.414l-7 7a2 2 0 0 1-2.828 0l-7.5-7.5a2 2 0 0 1 0-2.828l7-7A2 2 0 0 1 11.5 2.5Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <circle cx="16" cy="8" r="1.6" fill="currentColor" />
        </svg>
      </span>
      <span className="text-lg font-bold tracking-tight text-ink">
        {site.name}
      </span>
    </a>
  );
}

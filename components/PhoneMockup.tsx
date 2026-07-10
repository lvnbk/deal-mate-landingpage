// Mockup điện thoại hiển thị feed deal — mô phỏng giao diện app mobile.

type Deal = {
  title: string;
  source: string;
  price: string;
  original: string;
  discount: string;
};

const deals: Deal[] = [
  {
    title: 'iPhone 15 128GB',
    source: 'FPT Shop',
    price: '16.990.000₫',
    original: '22.990.000₫',
    discount: '-26%',
  },
  {
    title: 'Máy giặt LG Inverter 9kg',
    source: 'Điện Máy Xanh',
    price: '6.490.000₫',
    original: '9.990.000₫',
    discount: '-35%',
  },
  {
    title: 'Sữa Similac 5G 900g',
    source: 'Con Cưng',
    price: '389.000₫',
    original: '525.000₫',
    discount: '-26%',
  },
];

export function PhoneMockup() {
  return (
    <div className="relative mx-auto w-[280px] animate-float">
      {/* Vầng sáng nền */}
      <div className="absolute -inset-6 -z-10 rounded-[3rem] bg-gradient-to-b from-brand/20 to-accent/10 blur-2xl" />

      <div className="rounded-[2.5rem] border-[10px] border-ink bg-ink p-0 shadow-2xl">
        <div className="overflow-hidden rounded-[1.9rem] bg-surface">
          {/* Notch */}
          <div className="relative bg-white pt-3">
            <div className="absolute left-1/2 top-1.5 h-1.5 w-16 -translate-x-1/2 rounded-full bg-ink/80" />
            {/* Header app */}
            <div className="flex items-center justify-between px-4 pb-3 pt-2">
              <div>
                <p className="text-[10px] text-muted">Hôm nay</p>
                <p className="text-base font-bold text-ink">Hot Deal 🔥</p>
              </div>
              <div className="h-8 w-8 rounded-full bg-surface" />
            </div>
            {/* Chip filter */}
            <div className="flex gap-2 px-4 pb-3">
              <span className="rounded-full bg-brand px-3 py-1 text-[10px] font-semibold text-white">
                Tất cả
              </span>
              <span className="rounded-full bg-surface px-3 py-1 text-[10px] font-medium text-subtle">
                Điện tử
              </span>
              <span className="rounded-full bg-surface px-3 py-1 text-[10px] font-medium text-subtle">
                Mẹ & bé
              </span>
            </div>
          </div>

          {/* Feed */}
          <div className="space-y-3 px-3 pb-6 pt-3">
            {deals.map((deal) => (
              <div
                key={deal.title}
                className="flex gap-3 rounded-2xl bg-white p-3 shadow-sm"
              >
                <div className="relative h-16 w-16 shrink-0 rounded-xl bg-surface">
                  <span className="absolute -left-1 -top-1 rounded-md bg-brand px-1.5 py-0.5 text-[9px] font-bold text-white">
                    {deal.discount}
                  </span>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-semibold text-ink">
                    {deal.title}
                  </p>
                  <p className="mt-0.5 text-[10px] text-muted">{deal.source}</p>
                  <div className="mt-1 flex items-baseline gap-1.5">
                    <span className="text-sm font-bold text-brand">
                      {deal.price}
                    </span>
                    <span className="text-[10px] text-muted line-through">
                      {deal.original}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

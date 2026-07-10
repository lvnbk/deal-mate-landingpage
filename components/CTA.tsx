import { StoreButtons } from './StoreButtons';

export function CTA() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20">
      <div className="relative overflow-hidden rounded-3xl bg-ink px-6 py-16 text-center shadow-xl sm:px-12">
        <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-brand/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -right-16 h-64 w-64 rounded-full bg-accent/30 blur-3xl" />

        <div className="relative">
          <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Đừng để món hời trôi qua
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-white/70">
            Tải Giá Tốt ngay hôm nay và bắt đầu săn sale thông minh hơn — miễn
            phí, không quảng cáo làm phiền.
          </p>
          <StoreButtons
            variant="onDark"
            className="mt-8 flex flex-col items-center [&>div]:justify-center"
          />
        </div>
      </div>
    </section>
  );
}

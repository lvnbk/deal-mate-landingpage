import { PhoneMockup } from './PhoneMockup';
import { StoreButtons } from './StoreButtons';

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Nền gradient nhẹ */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-surface to-white" />
      <div className="pointer-events-none absolute -right-40 -top-40 -z-10 h-96 w-96 rounded-full bg-brand/10 blur-3xl" />

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-2 md:py-24">
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1 text-xs font-medium text-subtle">
            <span className="h-2 w-2 rounded-full bg-success" />
            Cập nhật deal mới mỗi 6 giờ
          </span>

          <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight text-ink sm:text-5xl">
            Săn sale mọi sàn,{' '}
            <span className="text-brand">chỉ trong một app.</span>
          </h1>

          <p className="mt-5 max-w-md text-lg leading-relaxed text-subtle">
            Giá Tốt gom hot deal từ Điện Máy Xanh, FPT Shop, CellphoneS, Con
            Cưng và nhiều nguồn nữa. Chúng tôi lọc bỏ &ldquo;sale ảo&rdquo;, chỉ
            giữ khuyến mãi thực sự đáng mua.
          </p>

          <div className="mt-8" id="download">
            <StoreButtons />
          </div>

          <div className="mt-8 flex items-center gap-6 text-sm text-subtle">
            <div>
              <p className="text-xl font-bold text-ink">7+</p>
              <p>Nguồn TMĐT</p>
            </div>
            <div className="h-8 w-px bg-line" />
            <div>
              <p className="text-xl font-bold text-ink">Miễn phí</p>
              <p>Không quảng cáo làm phiền</p>
            </div>
            <div className="h-8 w-px bg-line" />
            <div>
              <p className="text-xl font-bold text-ink">iOS &amp; Android</p>
              <p>Sắp ra mắt cả hai</p>
            </div>
          </div>
        </div>

        <div className="flex justify-center">
          <PhoneMockup />
        </div>
      </div>
    </section>
  );
}

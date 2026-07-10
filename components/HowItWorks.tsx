const steps = [
  {
    step: '01',
    title: 'Tải app & chọn sở thích',
    desc: 'Cài đặt miễn phí, chọn nhanh danh mục và nguồn TMĐT bạn quan tâm. Không cần tài khoản.',
  },
  {
    step: '02',
    title: 'Lướt feed hot deal',
    desc: 'App tự tổng hợp và lọc khuyến mãi mỗi 6 giờ, sắp xếp theo mức giảm giá cao nhất cho bạn.',
  },
  {
    step: '03',
    title: 'Chạm để mua tại nguồn',
    desc: 'Thấy món ưng ý? Chạm một cái để chuyển thẳng tới trang bán chính hãng và chốt đơn.',
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="mx-auto max-w-6xl px-5 py-20">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-semibold uppercase tracking-wider text-brand">
          Cách hoạt động
        </p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Ba bước tới món hời
        </h2>
      </div>

      <div className="mt-14 grid gap-8 md:grid-cols-3">
        {steps.map((s, i) => (
          <div key={s.step} className="relative">
            {i < steps.length - 1 && (
              <div className="absolute left-14 top-6 hidden h-px w-full bg-line md:block" />
            )}
            <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-brand text-lg font-bold text-white shadow-md">
              {s.step}
            </div>
            <h3 className="mt-5 text-lg font-semibold text-ink">{s.title}</h3>
            <p className="mt-2 leading-relaxed text-subtle">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

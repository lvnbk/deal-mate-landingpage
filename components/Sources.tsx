import { sources } from '@/lib/site';

export function Sources() {
  return (
    <section id="sources" className="border-y border-line bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-20">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand">
            Nguồn deal
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Tổng hợp từ những sàn bạn đã tin dùng
          </h2>
          <p className="mt-4 text-lg text-subtle">
            Chúng tôi liên tục theo dõi các trang TMĐT lớn nhất Việt Nam — và
            còn thêm nữa.
          </p>
        </div>

        <div className="mt-12 flex flex-wrap justify-center gap-3">
          {sources.map((name) => (
            <span
              key={name}
              className="rounded-full border border-line bg-white px-5 py-2.5 text-sm font-semibold text-ink shadow-sm"
            >
              {name}
            </span>
          ))}
          <span className="rounded-full border border-dashed border-muted bg-white px-5 py-2.5 text-sm font-medium text-muted">
            + đang thêm…
          </span>
        </div>
      </div>
    </section>
  );
}

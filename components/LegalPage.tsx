import { Header } from './Header';
import { Footer } from './Footer';
import { site } from '@/lib/site';

export function LegalPage({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-3xl px-5 py-16">
        <a
          href="/"
          className="text-sm font-medium text-accent hover:underline"
        >
          ← Về trang chủ
        </a>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          {title}
        </h1>
        <p className="mt-2 text-sm text-muted">
          Cập nhật lần cuối: {site.legalUpdatedAt}
        </p>
        <div className="prose-legal mt-8">{children}</div>
      </main>
      <Footer />
    </>
  );
}

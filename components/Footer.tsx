import { Logo } from './Logo';
import { site } from '@/lib/site';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-white">
      <div className="mx-auto max-w-6xl px-5 py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-xs">
            <Logo />
            <p className="mt-3 text-sm leading-relaxed text-subtle">
              {site.description}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            <div>
              <p className="text-sm font-semibold text-ink">Sản phẩm</p>
              <ul className="mt-3 space-y-2 text-sm text-subtle">
                <li>
                  <a href="/#features" className="hover:text-ink">
                    Tính năng
                  </a>
                </li>
                <li>
                  <a href="/#sources" className="hover:text-ink">
                    Nguồn deal
                  </a>
                </li>
                <li>
                  <a href="/#download" className="hover:text-ink">
                    Tải app
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-sm font-semibold text-ink">Pháp lý</p>
              <ul className="mt-3 space-y-2 text-sm text-subtle">
                <li>
                  <a href="/privacy/" className="hover:text-ink">
                    Chính sách bảo mật
                  </a>
                </li>
                <li>
                  <a href="/terms-of-services/" className="hover:text-ink">
                    Điều khoản dịch vụ
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-sm font-semibold text-ink">Liên hệ</p>
              <ul className="mt-3 space-y-2 text-sm text-subtle">
                <li>
                  <a href={`mailto:${site.email}`} className="hover:text-ink">
                    {site.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-line pt-6 text-sm text-muted sm:flex-row">
          <p>
            © {year} {site.name}. Bảo lưu mọi quyền.
          </p>
          <p>Made in Vietnam 🇻🇳</p>
        </div>
      </div>
    </footer>
  );
}

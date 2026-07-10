const faqs = [
  {
    q: 'Giá Tốt có miễn phí không?',
    a: 'Có. App hoàn toàn miễn phí tải và sử dụng. Chúng tôi có thể nhận hoa hồng tiếp thị liên kết khi bạn mua qua liên kết trong app, nhưng điều này không làm giá bạn mua tăng lên.',
  },
  {
    q: 'Deal được cập nhật thường xuyên không?',
    a: 'Hệ thống tự động quét các nguồn TMĐT mỗi 6 giờ để đảm bảo khuyến mãi luôn mới. Bạn có thể bật thông báo để nhận deal ngay khi xuất hiện.',
  },
  {
    q: 'Tôi mua hàng trực tiếp trên Giá Tốt à?',
    a: 'Không. Giá Tốt chỉ tổng hợp và giới thiệu deal. Khi chạm vào một khuyến mãi, bạn được chuyển tới trang bán chính hãng (FPT Shop, Điện Máy Xanh…) để hoàn tất mua hàng an toàn tại nguồn.',
  },
  {
    q: 'App có thu thập thông tin cá nhân của tôi không?',
    a: 'Chúng tôi hạn chế tối đa dữ liệu thu thập và không yêu cầu tài khoản để dùng app. Xem chi tiết tại trang Chính sách bảo mật.',
  },
  {
    q: 'Có hỗ trợ cả iPhone và Android không?',
    a: 'Có. Giá Tốt có mặt trên cả App Store (iOS) và Google Play (Android).',
  },
];

export function Faq() {
  return (
    <section id="faq" className="border-t border-line bg-surface">
      <div className="mx-auto max-w-3xl px-5 py-20">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand">
            Câu hỏi thường gặp
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Có thể bạn đang thắc mắc
          </h2>
        </div>

        <div className="mt-12 space-y-3">
          {faqs.map((item) => (
            <details
              key={item.q}
              className="group rounded-2xl border border-line bg-white p-5 [&_svg]:open:rotate-45"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-ink">
                {item.q}
                <svg
                  className="shrink-0 text-brand transition-transform"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <path
                    d="M12 5v14M5 12h14"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </summary>
              <p className="mt-3 leading-relaxed text-subtle">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

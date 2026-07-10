type Feature = {
  icon: React.ReactNode;
  title: string;
  desc: string;
};

function Icon({ path }: { path: string }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path
        d={path}
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const features: Feature[] = [
  {
    icon: <Icon path="M3 6h18M3 12h18M3 18h12" />,
    title: 'Một feed, mọi khuyến mãi',
    desc: 'Không phải mở 7 app khác nhau. Tất cả hot deal quy về một dòng thời gian duy nhất, sắp theo mức giảm giá.',
  },
  {
    icon: <Icon path="M12 3l2.5 5 5.5.8-4 3.9.9 5.5L12 21l-4.9-2.8.9-5.5-4-3.9L9.5 8 12 3Z" />,
    title: 'Chỉ deal thật, không sale ảo',
    desc: 'Bộ lọc tự động loại bỏ các khuyến mãi nâng giá gốc. Chỉ hiện món có mức giảm thực sự đáng tiền.',
  },
  {
    icon: <Icon path="M15 17h5l-1.4-1.4A2 2 0 0 1 18 14.2V11a6 6 0 0 0-4-5.7V5a2 2 0 1 0-4 0v.3A6 6 0 0 0 6 11v3.2a2 2 0 0 1-.6 1.4L4 17h5m6 0a3 3 0 1 1-6 0" />,
    title: 'Nhận thông báo khi có deal',
    desc: 'Theo dõi danh mục hoặc nguồn yêu thích. App báo ngay khi xuất hiện deal mới khớp sở thích của bạn.',
  },
  {
    icon: <Icon path="M20 7L9 18l-5-5" />,
    title: 'Lưu deal để mua sau',
    desc: 'Chưa mua ngay? Lưu lại vào danh sách của bạn và quay lại bất cứ lúc nào — không lo bỏ lỡ.',
  },
  {
    icon: <Icon path="M4 4h16v12H5.2L4 17.2V4Zm4 4h8M8 11h5" />,
    title: 'Đủ mọi ngành hàng',
    desc: 'Điện thoại, điện máy, gia dụng, mẹ & bé... deal từ nhiều lĩnh vực gói gọn trong một nơi.',
  },
  {
    icon: <Icon path="M13 2L3 14h7l-1 8 10-12h-7l1-8Z" />,
    title: 'Nhanh, nhẹ, miễn phí',
    desc: 'Tải xuống trong vài giây, không yêu cầu đăng ký, không quảng cáo pop-up làm phiền trải nghiệm.',
  },
];

export function Features() {
  return (
    <section id="features" className="mx-auto max-w-6xl px-5 py-20">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-semibold uppercase tracking-wider text-brand">
          Tính năng
        </p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Mọi thứ bạn cần để không bao giờ mua hớ
        </h2>
        <p className="mt-4 text-lg text-subtle">
          Được thiết kế cho người Việt săn sale — đơn giản, trung thực và đúng
          trọng tâm.
        </p>
      </div>

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((f) => (
          <div
            key={f.title}
            className="group rounded-2xl border border-line bg-white p-6 transition-all hover:-translate-y-1 hover:border-brand/30 hover:shadow-lg"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand/10 text-brand transition-colors group-hover:bg-brand group-hover:text-white">
              {f.icon}
            </div>
            <h3 className="mt-4 text-lg font-semibold text-ink">{f.title}</h3>
            <p className="mt-2 leading-relaxed text-subtle">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

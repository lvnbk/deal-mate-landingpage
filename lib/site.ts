// Cấu hình dùng chung cho toàn bộ landing page.
// Đổi các giá trị này khi có link store / domain thật.

export const site = {
  name: 'Giá Tốt',
  tagline: 'Săn sale mọi sàn TMĐT Việt Nam',
  description:
    'Tổng hợp hot deal từ các trang thương mại điện tử lớn — chỉ hiện những khuyến mãi thực sự đáng mua.',
  email: 'hello@giatot.tech',
  domain: 'giatot.tech',
  // App còn trong quá trình phát triển → nút tải hiện trạng thái "Sắp ra mắt".
  // Khi lên store: đổi comingSoon = false và điền link thật bên dưới.
  comingSoon: true,
  appStoreUrl: '#',
  playStoreUrl: '#',
  // Ngày cập nhật văn bản pháp lý.
  legalUpdatedAt: '10/07/2026',
};

export type NavLink = { label: string; href: string };

export const navLinks: NavLink[] = [
  { label: 'Tính năng', href: '/#features' },
  { label: 'Nguồn deal', href: '/#sources' },
  { label: 'Cách hoạt động', href: '/#how' },
  { label: 'Câu hỏi', href: '/#faq' },
];

// Các nguồn TMĐT app đang tổng hợp (khớp với backend `sources`).
export const sources = [
  'Điện Máy Xanh',
  'FPT Shop',
  'CellphoneS',
  'Con Cưng',
  'Nguyễn Kim',
  'Thế Giới Di Động',
  'Hoàng Hà Mobile',
];

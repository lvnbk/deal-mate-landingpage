import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin', 'vietnamese'],
  variable: '--font-inter',
  display: 'swap',
});

const SITE_NAME = 'Giá Tốt';
const SITE_DESC =
  'Trợ lý săn sale — tổng hợp hot deal từ Điện Máy Xanh, FPT Shop, CellphoneS, Con Cưng, Nguyễn Kim và nhiều nguồn TMĐT lớn ở Việt Nam. Một app, mọi khuyến mãi.';

export const metadata: Metadata = {
  title: {
    default: `${SITE_NAME} — Săn sale mọi sàn TMĐT Việt Nam`,
    template: `%s · ${SITE_NAME}`,
  },
  description: SITE_DESC,
  applicationName: SITE_NAME,
  keywords: [
    'săn sale',
    'khuyến mãi',
    'hot deal',
    'Điện Máy Xanh',
    'FPT Shop',
    'CellphoneS',
    'giá tốt',
    'so sánh giá',
  ],
  openGraph: {
    title: `${SITE_NAME} — Săn sale mọi sàn TMĐT Việt Nam`,
    description: SITE_DESC,
    type: 'website',
    locale: 'vi_VN',
    siteName: SITE_NAME,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE_NAME} — Săn sale mọi sàn TMĐT Việt Nam`,
    description: SITE_DESC,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi" className={inter.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}

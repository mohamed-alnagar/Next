import './globals.css';

export const metadata = {
  title: 'المتجر الإلكتروني',
  description: 'تطبيق Next.js متقدم',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body className="bg-gray-50">{children}</body>
    </html>
  );
}
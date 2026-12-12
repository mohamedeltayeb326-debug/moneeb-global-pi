import Header from './Header';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body style={{ margin: 0, fontFamily: 'sans-serif' }}>
        <Header />
        <main>{children}</main>
      </body>
    </html>
  );
}
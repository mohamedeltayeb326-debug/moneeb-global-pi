import './globals.css';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body style={{ margin: 0, fontFamily: 'Arial, sans-serif', background: '#f9f9f9' }}>
        <header style={{ background: '#1a5c2a', color: '#fff', padding: '12px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'sticky', top: 0, zIndex: 100 }}>
          <a href="/" style={{ color: '#fff', textDecoration: 'none', fontSize: '20px', fontWeight: 'bold' }}>🌾 سودان أجرو - MONEEB GLOBAL</a>
          <details style={{ position: 'relative' }}>
            <summary style={{ listStyle: 'none', cursor: 'pointer', fontSize: '26px', padding: '4px 10px', background: '#fff', color: '#1a5c2a', borderRadius: '8px', userSelect: 'none' }}>☰</summary>
            <div style={{ position: 'absolute', left: 0, top: '48px', background: '#fff', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.2)', minWidth: '220px', overflow: 'hidden', color: '#333' }}>
              <a href="/" style={{ display: 'block', padding: '12px 16px', textDecoration: 'none', color: '#333', borderBottom: '1px solid #eee' }}>🌾 المحاصيل الرئيسية</a>
              <a href="/fertilizers" style={{ display: 'block', padding: '12px 16px', textDecoration: 'none', color: '#333', borderBottom: '1px solid #eee' }}>🧪 الأسمدة</a>
              <a href="/equipment" style={{ display: 'block', padding: '12px 16px', textDecoration: 'none', color: '#333', borderBottom: '1px solid #eee' }}>🚜 المعدات الزراعية</a>
              <a href="/lands" style={{ display: 'block', padding: '12px 16px', textDecoration: 'none', color: '#333', borderBottom: '1px solid #eee' }}>🌍 الأراضي الزراعية</a>
              <a href="/order" style={{ display: 'block', padding: '12px 16px', textDecoration: 'none', color: '#1a5c2a', fontWeight: 'bold' }}>📩 اطلب الآن</a>
            </div>
          </details>
        </header>
        {children}
        <footer style={{ textAlign: 'center', padding: '20px', color: '#777', fontSize: '13px' }}>سودان أجرو - MONEEB GLOBAL - من السودان إلى العالم - بورتسودان</footer>
      </body>
    </html>
  );
}
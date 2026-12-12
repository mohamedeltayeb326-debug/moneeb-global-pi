export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body style={{ margin: 0, fontFamily: "sans-serif" }}>
              <header style={{ background: "#1a5c2a", color: "white", padding: "10px 16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <img src="/images/logo.png" alt="Sudan Agro" style={{ height: 62, width: 62, objectFit: "contain", background: "white", padding: 6, borderRadius: "50%" }} />git add src/app/layout.tsx
        <span style={{ fontWeight: "bold" }}>MONEEB GLOBAL - سودان أجرو</span>
      </div>
          <details style={{ position: "relative" }}>
            <summary style={{ cursor: "pointer", fontSize: 22, listStyle: "none" }}>☰</summary>
            <div style={{ position: "absolute", left: 0, top: 48, background: "white", color: "black", width: 280, borderRadius: 12, boxShadow: "0 4px 16px rgba(0,0,0,0.2)", padding: "12px 0", zIndex: 100, maxHeight: "80vh", overflowY: "auto" }}>
              <a href="/" style={{ display: "block", padding: "12px 16px", textDecoration: "none", color: "black" }}>🏠 الرئيسية</a>
              <a href="/fertilizers" style={{ display: "block", padding: "12px 16px", textDecoration: "none", color: "black" }}>🌱 أسمدة</a>
              <a href="/equipment" style={{ display: "block", padding: "12px 16px", textDecoration: "none", color: "black" }}>🚜 معدات</a>
              <a href="/lands" style={{ display: "block", padding: "12px 16px", textDecoration: "none", color: "black" }}>🌾 أراضي زراعية</a>
              <a href="/order" style={{ display: "block", padding: "12px 16px", textDecoration: "none", color: "black", fontWeight: "bold", background: "#f0f7f0" }}>🛒 اطلب الآن</a>

              {/* الأسعار اليوم - في القائمة المنسدلة */}
              <div style={{ marginTop: 8, paddingTop: 12, borderTop: "1px solid #eee" }}>
                <div style={{ padding: "0 16px 10px", fontWeight: "bold", color: "#1a5c2a", fontSize: 14 }}>🌾 الأسعار اليوم</div>
                {[
                  { name: "سمسم أبيض", price: "32,500", key: "white-sesame" },
{ name: "سمسم أحمر", price: "30,000 SDG", key: "red-sesame" },
{ name: "صمغ عربي", price: "18,000", key: "gum-arabic" },
{ name: "فول سوداني", price: "15,500 SDG", key: "peanuts" },
{ name: "كركديه", price: "12,000 SDG", key: "hibiscus" },
{ name: "تبلدي", price: "12,000 SDG", key: "baobab" },
                  { name: "فول سوداني", price: "___", key: "peanuts" },
                ].map((item) => (
                  <a key={item.key} href={`/order?product=${item.key}`} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 12px", background: "#f8f9fa", margin: "0 8px 6px", borderRadius: 10, textDecoration: "none", color: "#333", fontSize: 14 }}>
                    <span style={{ fontWeight: "bold" }}>{item.name}</span>
                    <span>
                      <span style={{ color: "#1a5c2a", fontWeight: "bold" }}>{item.price}</span>
                      <span style={{ color: "#888", fontSize: 12 }}> دولار / طن</span>
                                            <span style={{ color: "#1a5c2a", marginRight: 6 }}>→</span>
                    </span>
                  </a>
                ))}
                <p style={{ fontSize: 12, color: "#888", textAlign: "center", margin: "4px 0 8px" }}>اضغط على أي محصول للطلب</p>
              </div>
            </div>
          </details>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
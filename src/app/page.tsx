"use client";

export default function Home() {
  const prices = [
    { name: "سمسم أبيض", price: "___", emoji: "🌱", key: "white-sesame" },
    { name: "سمسم أحمر", price: "___", emoji: "🟤", key: "red-sesame" },
    { name: "صمغ عربي", price: "___", emoji: "🌳", key: "gum-arabic" },
    { name: "كركدي", price: "___", emoji: "🌺", key: "hibiscus" },
    { name: "فول سوداني", price: "___", emoji: "🥜", key: "peanuts" },
  ];

  const crops = [
    { name: "سمسم أبيض", desc: "سمسم سوداني فاخر عالي الجودة للتصدير", key: "white-sesame", emoji: "🌱" },
    { name: "سمسم أحمر", desc: "سمسم أحمر طبيعي بجودة ممتازة", key: "red-sesame", emoji: "🟤" },
    { name: "صمغ عربي", desc: "أجود أنواع الصمغ العربي من السودان", key: "gum-arabic", emoji: "🌳" },
    { name: "كركدي", desc: "كركدي سوداني أحمر طبيعي 100%", key: "hibiscus", emoji: "🌺" },
    { name: "فول سوداني", desc: "فول سوداني ممتاز للتصنيع والتصدير", key: "peanuts", emoji: "🥜" },
    { name: "تبلدي / قنقليز", desc: "مسحوق التبلدي الطبيعي الغني بالفيتامينات", key: "baobab", emoji: "🍈" },
    { name: "عدسية / لوبيا", desc: "عدسية سودانية عالية الجودة", key: "adasia", emoji: "🫘" },
    { name: "سنا مكي", desc: "سنا مكي طبيعي للتصدير", key: "senna", emoji: "🌿" },
    { name: "ليمون مجفف", desc: "ليمون مجفف طبيعي", key: "dried-lemon", emoji: "🍋" },
  ];

  return (
    <main style={{ fontFamily: "sans-serif", direction: "rtl", background: "#fff" }}>

      {/* شريط الأسعار المتحرك */}
      <div style={{ background: "#1a5c2a", color: "#fff", overflow: "hidden", padding: "10px 0", position: "sticky", top: 0, zIndex: 100 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, paddingRight: 16 }}>
          <span style={{ background: "#fff", color: "#1a5c2a", padding: "4px 12px", borderRadius: 20, fontSize: 13, fontWeight: "bold", whiteSpace: "nowrap", zIndex: 1 }}>
            🌾 الأسعار اليوم
          </span>
          <div className="marquee-track">
            {[...prices, ...prices].map((item, i) => (
              <span key={i} style={{ fontSize: 15, whiteSpace: "nowrap" }}>
                <b>{item.name}:</b> <span style={{ color: "#ffeb3b", fontWeight: "bold" }}>{item.price} دولار / طن</span>
                <span style={{ marginRight: 40, color: "#a5d6a7" }}>•</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* الهيدر */}
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 20px", maxWidth: 1000, margin: "0 auto" }}>
        <h1 style={{ margin: 0, color: "#1a5c2a", fontSize: 26 }}>🌾 MONEEB GLOBAL</h1>
        <div style={{ display: "flex", gap: 10 }}>
          <a href="/order" style={{ background: "#1a5c2a", color: "#fff", padding: "10px 18px", borderRadius: 8, textDecoration: "none", fontWeight: "bold" }}>اطلب الآن</a>
          <a href="/track" style={{ background: "#fff", color: "#1a5c2a", padding: "10px 18px", borderRadius: 8, border: "1px solid #1a5c2a", textDecoration: "none", fontWeight: "bold" }}>تتبع شحنتك</a>
        </div>
      </header>

      {/* الواجهة */}
      <div style={{ background: "linear-gradient(135deg, #1a5c2a, #2e7d32)", color: "#fff", padding: "50px 20px", textAlign: "center" }}>
        <h1 style={{ fontSize: 36, margin: "0 0 10px" }}>Sudan Agro - سودان أجرو</h1>
        <p style={{ fontSize: 18, maxWidth: 700, margin: "0 auto 20px", lineHeight: 1.8 }}>
          منصة سودانية عالمية لتصدير المحاصيل السودانية - من المزارع مباشرة إلى ميناء بورسودان وإلى العالم
        </p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <a href="/order" style={{ background: "#ffeb3b", color: "#1a5c2a", padding: "14px 28px", borderRadius: 10, textDecoration: "none", fontWeight: "bold", fontSize: 17 }}>اطلب محصولك الآن</a>
          <a href="/track" style={{ background: "#fff", color: "#1a5c2a", padding: "14px 28px", borderRadius: 10, textDecoration: "none", fontWeight: "bold", fontSize: 17 }}>تتبع شحنتك 📦</a>
        </div>
      </div>

      {/* كروت الأسعار */}
      <div style={{ padding: "30px 20px", background: "#f8f9fa" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <h2 style={{ margin: 0, color: "#1a5c2a", fontSize: 24 }}>💰 الأسعار اليوم</h2>
            <span style={{ background: "#e8f5e9", color: "#2e7d32", padding: "6px 12px", borderRadius: 20, fontSize: 13, fontWeight: "bold" }}>آخر تحديث: اليوم</span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 16 }}>
            {prices.map((item) => (
              <div key={item.key} style={{ background: "#fff", border: "1px solid #e0e0e0", borderRadius: 12, padding: 20, textAlign: "center" }}>
                <div style={{ fontSize: 32 }}>{item.emoji}</div>
                <h3 style={{ margin: "10px 0 5px" }}>{item.name}</h3>
                <div style={{ fontSize: 24, fontWeight: "bold", color: "#1a5c2a", margin: "10px 0" }}>{item.price} <span style={{ fontSize: 13, fontWeight: "normal", color: "#666" }}>دولار / طن</span></div>
                <a href={`/order?product=${item.key}`} style={{ display: "inline-block", background: "#1a5c2a", color: "#fff", padding: "8px 20px", borderRadius: 8, textDecoration: "none", fontSize: 14, fontWeight: "bold" }}>اطلب الآن</a>
              </div>
            ))}
          </div>
          <p style={{ textAlign: "center", color: "#888", fontSize: 13, marginTop: 16 }}>الأسعار قابلة للتغيير حسب السوق والجودة والكمية - تواصل معنا على واتساب للتأكيد</p>
        </div>
      </div>

      {/* المحاصيل */}
      <div style={{ padding: "30px 20px", maxWidth: 1000, margin: "0 auto" }}>
        <h2 style={{ textAlign: "center", color: "#1a5c2a", fontSize: 26 }}>محاصيلنا السودانية</h2>
        <p style={{ textAlign: "center", color: "#666" }}>كل المحاصيل السودانية للتصدير - جودة مضمونة من المزارع مباشرة</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 16, marginTop: 20 }}>
          {crops.map((c) => (
            <div key={c.key} style={{ border: "1px solid #eee", borderRadius: 12, padding: 20, textAlign: "center" }}>
              <div style={{ fontSize: 36 }}>{c.emoji}</div>
              <h3 style={{ margin: "10px 0 5px" }}>{c.name}</h3>
              <p style={{ color: "#666", fontSize: 14, lineHeight: 1.6 }}>{c.desc}</p>
              <a href={`/order?product=${c.key}`} style={{ display: "inline-block", marginTop: 10, background: "#1a5c2a", color: "#fff", padding: "9px 22px", borderRadius: 8, textDecoration: "none", fontWeight: "bold" }}>اطلب الآن</a>
            </div>
          ))}
        </div>
      </div>

      {/* الفوتر */}
      <footer style={{ background: "#1a5c2a", color: "#fff", padding: "30px 20px", textAlign: "center" }}>
        <h3 style={{ margin: "0 0 10px" }}>MONEEB GLOBAL - Sudan Agro</h3>
        <p style={{ margin: "0 0 16px", color: "#c8e6c9" }}>منصة سودانية عالمية للمحاصيل الزراعية</p>
        <a href="https://wa.me/905550654473" target="_blank" style={{ display: "inline-block", background: "#25D366", color: "#fff", padding: "12px 28px", borderRadius: 10, textDecoration: "none", fontWeight: "bold" }}>تواصل واتساب 💬</a>
        <p style={{ marginTop: 16, fontSize: 13, color: "#a5d6a7" }}>© 2026 MONEEB GLOBAL - جميع الحقوق محفوظة</p>
      </footer>

    </main>
  );
}
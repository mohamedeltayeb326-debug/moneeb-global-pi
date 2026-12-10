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
    <div style={{ fontFamily: "sans-serif", direction: "rtl", background: "#fbfdfb", color: "#1a1a1a" }}>

      {/* شريط الأسعار - ثابت فوق بدون ما يغطي العنوان */}
      <div style={{ background: "#0f3d1e", color: "#fff", overflow: "hidden", padding: "9px 0" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, paddingRight: 16 }}>
          <span style={{ background: "#ffeb3b", color: "#0f3d1e", padding: "5px 14px", borderRadius: 999, fontSize: 13, fontWeight: "bold", whiteSpace: "nowrap" }}>
            🌾 الأسعار اليوم
          </span>
          <div className="marquee-track">
            {[...prices, ...prices].map((item, i) => (
              <span key={i} style={{ fontSize: 14, whiteSpace: "nowrap" }}>
                <b>{item.name}:</b> <span style={{ color: "#ffeb3b", fontWeight: "bold" }}>{item.price} دولار / طن</span>
                <span style={{ marginRight: 36, color: "#7fb685" }}>•</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* هيدر */}
      <header style={{ maxWidth: 1100, margin: "0 auto", padding: "18px 20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ width: 44, height: 44, background: "#0f3d1e", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24 }}>🌾</span>
          <div>
            <div style={{ fontWeight: "bold", fontSize: 20, color: "#0f3d1e", lineHeight: 1.1 }}>MONEEB GLOBAL</div>
            <div style={{ fontSize: 12, color: "#777" }}>Sudan Agro • سودان أجرو</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <a href="/track" style={{ background: "#fff", color: "#0f3d1e", padding: "10px 18px", borderRadius: 999, border: "1px solid #ddd", textDecoration: "none", fontWeight: "bold", fontSize: 14 }}>📦 تتبع شحنتك</a>
          <a href="/order" style={{ background: "#0f3d1e", color: "#fff", padding: "10px 20px", borderRadius: 999, textDecoration: "none", fontWeight: "bold", fontSize: 14 }}>اطلب الآن →</a>
        </div>
      </header>

      {/* الواجهة الجديدة */}
      <section style={{ maxWidth: 1100, margin: "10px auto 0", padding: "0 20px" }}>
        <div style={{ background: "linear-gradient(135deg, #0f3d1e 0%, #1a6b33 60%, #2e9e4f 100%)", borderRadius: 24, padding: "48px 28px", color: "#fff", textAlign: "center", position: "relative", overflow: "hidden" }}>
          <span style={{ position: "absolute", top: 20, right: 30, fontSize: 80, opacity: 0.15 }}>🌾</span>
          <span style={{ position: "absolute", bottom: 10, left: 30, fontSize: 60, opacity: 0.15 }}>🌍</span>
          <span style={{ background: "rgba(255,255,255,0.18)", padding: "6px 14px", borderRadius: 999, fontSize: 13, fontWeight: "bold" }}>✦ من المزارع السودانية مباشرة إلى العالم</span>
          <h1 style={{ fontSize: 42, margin: "18px 0 10px", lineHeight: 1.2 }}>محاصيل سودانية أصلية<br />بجودة تصدير عالمية</h1>
          <p style={{ fontSize: 17, maxWidth: 680, margin: "0 auto 24px", lineHeight: 1.9, color: "#e6f4ea" }}>
            سمسم، صمغ عربي، كركدي، فول سوداني وأكثر — فحص جودة، تتبع كامل من المزرعة إلى ميناء بورسودان، ودفع على مراحل.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <a href="/order" style={{ background: "#ffeb3b", color: "#0f3d1e", padding: "14px 30px", borderRadius: 999, textDecoration: "none", fontWeight: "bold", fontSize: 16 }}>اطلب محصولك الآن</a>
            <a href="https://wa.me/905550654473" target="_blank" style={{ background: "#fff", color: "#0f3d1e", padding: "14px 28px", borderRadius: 999, textDecoration: "none", fontWeight: "bold", fontSize: 16 }}>💬 واتساب مباشر</a>
          </div>
          <div style={{ display: "flex", gap: 20, justifyContent: "center", marginTop: 28, flexWrap: "wrap", fontSize: 14, color: "#d6ecd9" }}>
            <span>✅ فحص جودة قبل الشحن</span>
            <span>📦 تتبع من المزرعة إلى بورسودان</span>
            <span>🤝 دفع 30% / 40% / 30%</span>
          </div>
        </div>
      </section>

      {/* الأسعار */}
      <section style={{ maxWidth: 1100, margin: "0 auto", padding: "36px 20px 10px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
          <div>
            <h2 style={{ margin: 0, fontSize: 26, color: "#0f3d1e" }}>💰 الأسعار اليوم</h2>
            <p style={{ margin: "6px 0 0", color: "#777", fontSize: 14 }}>الأسعار قابلة للتغيير حسب السوق والجودة والكمية</p>
          </div>
          <span style={{ background: "#e8f5e9", color: "#2e7d32", padding: "7px 14px", borderRadius: 999, fontSize: 13, fontWeight: "bold" }}>آخر تحديث: اليوم</span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: 14 }}>
          {prices.map((item) => (
            <div key={item.key} style={{ background: "#fff", border: "1px solid #eee", borderRadius: 18, padding: "22px 16px", textAlign: "center", boxShadow: "0 4px 16px rgba(0,0,0,0.04)" }}>
              <div style={{ width: 52, height: 52, background: "#f0f7f0", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, margin: "0 auto" }}>{item.emoji}</div>
              <h3 style={{ margin: "12px 0 4px", fontSize: 17 }}>{item.name}</h3>
              <div style={{ fontSize: 22, fontWeight: "bold", color: "#0f3d1e", margin: "8px 0" }}>{item.price} <span style={{ fontSize: 12, fontWeight: "normal", color: "#888" }}>دولار / طن</span></div>
              <a href={`/order?product=${item.key}`} style={{ display: "block", background: "#0f3d1e", color: "#fff", padding: "9px", borderRadius: 999, textDecoration: "none", fontSize: 14, fontWeight: "bold" }}>اطلب الآن</a>
            </div>
          ))}
        </div>
      </section>

      {/* المحاصيل */}
      <section style={{ maxWidth: 1100, margin: "0 auto", padding: "36px 20px" }}>
        <h2 style={{ textAlign: "center", fontSize: 28, color: "#0f3d1e", margin: "0 0 8px" }}>محاصيلنا السودانية</h2>
        <p style={{ textAlign: "center", color: "#777", margin: "0 0 20px" }}>كل المحاصيل السودانية للتصدير - جودة مضمونة من المزارع مباشرة</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 14 }}>
          {crops.map((c) => (
            <div key={c.key} style={{ background: "#fff", border: "1px solid #eee", borderRadius: 18, padding: 20, display: "flex", gap: 14, alignItems: "flex-start" }}>
              <span style={{ fontSize: 30, background: "#f0f7f0", width: 52, height: 52, borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{c.emoji}</span>
              <div>
                <h3 style={{ margin: "0 0 6px", fontSize: 17 }}>{c.name}</h3>
                <p style={{ margin: 0, color: "#777", fontSize: 14, lineHeight: 1.6 }}>{c.desc}</p>
                <a href={`/order?product=${c.key}`} style={{ display: "inline-block", marginTop: 10, color: "#0f3d1e", fontWeight: "bold", fontSize: 14, textDecoration: "none" }}>اطلب الآن →</a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* لماذا نحن */}
      <section style={{ maxWidth: 1100, margin: "0 auto", padding: "0 20px 36px" }}>
        <div style={{ background: "#0f3d1e", borderRadius: 24, padding: "32px 24px", color: "#fff", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 20, textAlign: "center" }}>
          <div><div style={{ fontSize: 28 }}>✅</div><h4 style={{ margin: "10px 0 6px" }}>جودة مضمونة</h4><p style={{ margin: 0, color: "#c8e6c9", fontSize: 14 }}>فحص جودة قبل الشحن</p></div>
          <div><div style={{ fontSize: 28 }}>📦</div><h4 style={{ margin: "10px 0 6px" }}>تتبع كامل</h4><p style={{ margin: 0, color: "#c8e6c9", fontSize: 14 }}>من المزرعة إلى بورسودان</p></div>
          <div><div style={{ fontSize: 28 }}>🤝</div><h4 style={{ margin: "10px 0 6px" }}>دفع على مراحل</h4><p style={{ margin: 0, color: "#c8e6c9", fontSize: 14 }}>30% / 40% / 30% حسب الاتفاق</p></div>
          <div><div style={{ fontSize: 28 }}>💬</div><h4 style={{ margin: "10px 0 6px" }}>تواصل مباشر</h4><p style={{ margin: 0, color: "#c8e6c9", fontSize: 14 }}>واتساب مباشر معنا</p></div>
        </div>
      </section>

      {/* فوتر */}
      <footer style={{ background: "#0f3d1e", color: "#fff", padding: "32px 20px", textAlign: "center" }}>
        <h3 style={{ margin: "0 0 8px" }}>MONEEB GLOBAL - Sudan Agro</h3>
        <p style={{ margin: "0 0 18px", color: "#a5d6a7" }}>منصة سودانية عالمية للمحاصيل الزراعية</p>
        <a href="https://wa.me/905550654473" target="_blank" style={{ display: "inline-block", background: "#25D366", color: "#fff", padding: "12px 28px", borderRadius: 999, textDecoration: "none", fontWeight: "bold" }}>تواصل واتساب 💬</a>
        <p style={{ marginTop: 16, fontSize: 13, color: "#7fb685" }}>© 2026 MONEEB GLOBAL - جميع الحقوق محفوظة</p>
      </footer>

    </div>
  );
}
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

      <div style={{ background: "#0f3d1e", color: "#fff", overflow: "hidden", padding: "9px 0", position: "sticky", top: 0, zIndex: 50 }}>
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

      <section style={{ maxWidth: 1100, margin: "14px auto 0", padding: "0 20px" }}>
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

      <section style={{ maxWidth: 1100, margin: "0 auto", padding: "36px 20px 10px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
          <div>
            <h2 style={{ margin: 0, fontSize: 26, color: "#0f3d1e" }}>💰 الأسعار اليوم</h2>
            <p style={{ margin: "6px 0 0", color: "#777", fontSize: 14 }}>الأسعار قابلة للتغيير حسب السوق والجودة والكمية</p>
          </div>
          <span style={{ background: "#e8f5e9", color: "#2e7d32", padding: "7px 14px", borderRadius: 999, fontSize: 13, fontWeight: "bold" }}>آخر تحديث: اليوم</span>
        </div>
        <div style={{ display:
export default function Home() {
  const crops = [
    { slug: "white-sesame", name: "سمسم أبيض", img: "/images/white-sesame.jpg", desc: "سمسم أبيض سوداني فاخر للتصدير" },
    { slug: "red-sesame", name: "سمسم أحمر", img: "/images/red-sesame.jpeg", desc: "سمسم أحمر سوداني عالي الجودة" },
    { slug: "gum-arabic", name: "صمغ عربي", img: "/images/gum-arabic.jpeg", desc: "صمغ عربي أصلي من السودان" },
    { slug: "hibiscus", name: "كركديه", img: "/images/hibiscus.jpeg", desc: "كركديه سوداني طبيعي" },
    { slug: "peanuts", name: "فول سوداني", img: "/images/peanuts.jpeg", desc: "فول سوداني سوداني للتصدير" },
    { slug: "baobab", name: "تبلدي", img: "/images/baobab.jpg", desc: "تبلدي سوداني طبيعي - باوباب" },
    { slug: "lobia", name: "عدسية / لوبيا", img: "/images/lobia.jpg", desc: "عدسية ولوبيا سودانية للتصدير" },
    { slug: "senna", name: "سنامكي", img: "/images/senna.jpg", desc: "سنامكي سوداني عالي الجودة" },
    { slug: "dried-lemon", name: "ليمون مجفف", img: "/images/dried-lemon.jpg", desc: "ليمون مجفف سوداني طبيعي" },
  ];
  return (
    <main dir="rtl" style={{ padding: 20, fontFamily: "Arial", background: "#f6fdf8" }}>
      <div style={{ background: "#16a34a", color: "#fff", padding: 20, borderRadius: 12, textAlign: "center" }}>
        <h1>سودان أغرو - MONEEB GLOBAL</h1>
        <p>من السودان إلى العالم - عبر ميناء بورتسودان</p>
        <div style={{ marginTop: 12 }}>
          <a href="/fertilizers" style={{ background: "#fff", color: "#16a34a", padding: "8px 14px", borderRadius: 8, textDecoration: "none", margin: 4, display: "inline-block" }}>الأسمدة</a>
          <a href="/equipment" style={{ background: "#fff", color: "#16a34a", padding: "8px 14px", borderRadius: 8, textDecoration: "none", margin: 4, display: "inline-block" }}>المعدات</a>
          <a href="/lands" style={{ background: "#fff", color: "#16a34a", padding: "8px 14px", borderRadius: 8, textDecoration: "none", margin: 4, display: "inline-block" }}>الأراضي</a>
          <a href="/order" style={{ background: "#facc15", color: "#000", padding: "8px 14px", borderRadius: 8, textDecoration: "none", margin: 4, display: "inline-block" }}>اطلب الآن</a>
          <a href="/track" style={{ background: "#16a34a", color: "#fff", padding: "10px 18px", borderRadius: "8px", textDecoration: "none" }}>📦 تتبع شحنتك</a>
        </div>
{/* شريط الأسعار المتحرك - أعلى قسم الأسعار */}
<div style={{ background: "#1a5c2a", color: "#fff", overflow: "hidden", padding: "10px 0", position: "sticky", top: 0, zIndex: 100 }}>
  <style>{`
    @keyframes marquee {
      0% { transform: translateX(0); }
      100% { transform: translateX(50%); }
    }
    .marquee-track {
      display: flex;
      gap: 40px;
      whiteSpace: nowrap;
      animation: marquee 25s linear infinite;
      width: max-content;
    }
    .marquee-track:hover { animation-play-state: paused; }
  `}</style>
  <div style={{ display: "flex", alignItems: "center", gap: 12, paddingRight: 16 }}>
    <span style={{ background: "#fff", color: "#1a5c2a", padding: "4px 12px", borderRadius: 20, fontSize: 13, fontWeight: "bold", whiteSpace: "nowrap" }}>🌾 الأسعار اليوم</span>
    <div className="marquee-track">
      {[
        { name: "سمسم أبيض", price: "___" },
        { name: "سمسم أحمر", price: "___" },
        { name: "صمغ عربي", price: "___" },
        { name: "كركدي", price: "___" },
        { name: "فول سوداني", price: "___" },
        { name: "سمسم أبيض", price: "___" },
        { name: "سمسم أحمر", price: "___" },
        { name: "صمغ عربي", price: "___" },
        { name: "كركدي", price: "___" },
        { name: "فول سوداني", price: "___" },
      ].map((item, i) => (
        <span key={i} style={{ fontSize: 15, whiteSpace: "nowrap" }}>
          <b>{item.name}:</b> <span style={{ color: "#ffeb3b", fontWeight: "bold" }}>{item.price} دولار / طن</span>
          <span style={{ marginRight: 40, color: "#a5d6a7" }}>•</span>
        </span>
      ))}
    </div>
  </div>
</div>

{/* كروت الأسعار */}
<div style={{ padding: "24px 20px", background: "#f8f9fa" }}>
  <div style={{ maxWidth: 900, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 16 }}>
    {[
      { name: "سمسم أبيض", price: "___", emoji: "🌱" },
      { name: "سمسم أحمر", price: "___", emoji: "🟤" },
      { name: "صمغ عربي", price: "___", emoji: "🌳" },
      { name: "كركدي", price: "___", emoji: "🌺" },
      { name: "فول سوداني", price: "___", emoji: "🥜" },
    ].map((item) => (
      <div key={item.name} style={{ background: "#fff", border: "1px solid #e0e0e0", borderRadius: 12, padding: 20, textAlign: "center" }}>
        <div style={{ fontSize: 32 }}>{item.emoji}</div>
        <h3 style={{ margin: "10px 0 5px" }}>{item.name}</h3>
        <div style={{ fontSize: 24, fontWeight: "bold", color: "#1a5c2a", margin: "10px 0" }}>{item.price} <span style={{ fontSize: 13, fontWeight: "normal", color: "#666" }}>دولار / طن</span></div>
      </div>
    ))}
  </div>
</div>
      <h2 style={{ textAlign: "center", marginTop: 24 }}>محاصيل السودان التصديرية</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16, marginTop: 12 }}>
        {crops.map((c) => (
          <div key={c.slug} style={{ border: "1px solid #ddd", borderRadius: 12, overflow: "hidden", textAlign: "center", background: "#fff" }}>
            <img src={c.img} alt={c.name} style={{ width: "100%", height: 180, objectFit: "cover" }} />
            <div style={{ padding: 12 }}>
              <h3>{c.name}</h3>
              <p>{c.desc}</p>
              <a href={"/order?product=" + c.slug} style={{ display: "inline-block", background: "#16a34a", color: "#fff", padding: "10px 18px", borderRadius: 8, textDecoration: "none" }}>اطلب الآن</a>
            </div>
          </div>
        ))}
      </div>
      <h2 style={{ textAlign: "center", marginTop: 28 }}>تتبع الشحنة - من الشراء حتى ميناء بورتسودان</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16, marginTop: 12 }}>
        <div style={{ background: "#fff", border: "1px solid #ddd", borderRadius: 12, padding: 16, textAlign: "center" }}>
          <h3>1 - الشراء</h3>
          <p>شراء المحصول من المزارع مباشرة في القضارف والجزيرة</p>
        </div>
        <div style={{ background: "#fff", border: "1px solid #ddd", borderRadius: 12, padding: 16, textAlign: "center" }}>
          <h3>2 - الفحص</h3>
          <p>فحص الجودة والوزن والتعبئة في أكياس التصدير</p>
        </div>
        <div style={{ background: "#fff", border: "1px solid #ddd", borderRadius: 12, padding: 16, textAlign: "center" }}>
          <h3>3 - الشحن</h3>
          <p>شحن إلى ميناء بورتسودان وتجهيز أوراق التصدير</p>
        </div>
        <div style={{ background: "#fff", border: "1px solid #ddd", borderRadius: 12, padding: 16, textAlign: "center" }}>
          <h3>4 - التسليم</h3>
          <p>تسليم إلى جميع ولايات السودان أو إلى الموانئ العالمية</p>
        </div>
      </div>
      <div style={{ background: "#111827", color: "#fff", padding: 16, borderRadius: 12, textAlign: "center", marginTop: 28 }}>
        <p>سودان أغرو - MONEEB GLOBAL - من السودان إلى العالم - ميناء بورتسودان</p>
      </div>
    </main>
  );
}
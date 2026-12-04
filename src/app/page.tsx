export default function Home() {
  const crops = [
    { name: "سمسم أبيض", img: "/images/white-sesame.jpg", desc: "سمسم أبيض سوداني فاخر للتصدير" },
    { name: "سمسم أحمر", img: "/images/red-sesame.jpeg", desc: "سمسم أحمر سوداني عالي الجودة" },
    { name: "صمغ عربي", img: "/images/gum-arabic.jpeg", desc: "صمغ عربي أصلي من السودان" },
    { name: "كركديه", img: "/images/hibiscus.jpeg", desc: "كركديه سوداني طبيعي" },
    { name: "فول سوداني", img: "/images/peanuts.jpeg", desc: "فول سوداني سوداني للتصدير" },
  ];
  return (
    <main dir="rtl" style={{ padding: 20, fontFamily: "Arial" }}>
      <h1 style={{ textAlign: "center" }}>سودان أغرو - MONEEB GLOBAL</h1>
      <p style={{ textAlign: "center" }}>من السودان إلى العالم - عبر ميناء بورتسودان</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16, marginTop: 20 }}>
        {crops.map((c) => (
          <div key={c.name} style={{ border: "1px solid #ddd", borderRadius: 12, overflow: "hidden", textAlign: "center" }}>
            <img src={c.img} alt={c.name} style={{ width: "100%", height: 180, objectFit: "cover" }} />
            <div style={{ padding: 12 }}>
              <h3>{c.name}</h3>
              <p>{c.desc}</p>
              <a href="/order" style={{ display: "inline-block", background: "#16a34a", color: "#fff", padding: "10px 18px", borderRadius: 8, textDecoration: "none" }}>اطلب الآن</a>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
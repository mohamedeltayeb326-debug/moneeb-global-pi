const crops = [
  { id: 1, name: "سمسم أحمر", desc: "سمسم أحمر سوداني عالي الجودة، للتصدير والطحينة والحلويات.", img: "/images/red-sesame.jpeg" },
  { id: 2, name: "سمسم أبيض", desc: "سمسم أبيض نقي، مطلوب في أسواق الخليج وآسيا.", img: "/images/white-sesame.jpg" },
  { id: 3, name: "صمغ عربي", desc: "صمغ عربي سوداني أصلي، من أفضل الأنواع في العالم.", img: "/images/gum-arabic.jpeg" },
  { id: 4, name: "فول سوداني", desc: "فول سوداني سوداني، حبة كبيرة وطعم ممتاز.", img: "/images/peanuts.jpeg" },
  { id: 5, name: "تبلدي", desc: "تبلدي سوداني طبيعي، غني بالفيتامينات والألياف.", img: "/images/baobab.jpg" },
    { id: 6, name: "كركديه", desc: "كركديه سوداني أحمر داكن، للعصائر والتصدير، جودة عالية.", img: "/images/hibiscus.jpeg" },
];
export default function Home() {
  return (
    <div>
      <section style={{ background: "linear-gradient(135deg, #1a5c2a, #2d7a3a)", color: "white", textAlign: "center", padding: "50px 16px" }}>
        <h1 style={{ fontSize: 32, margin: "0 0 12px" }}>محاصيل سودانية أصلية</h1>
        <p style={{ fontSize: 18, margin: "0 0 24px" }}>بجودة تصدير عالمية - من المزرعة إلى بورسودان للعالم</p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <a href="/order" style={{ background: "white", color: "#1a5c2a", padding: "12px 24px", borderRadius: 8, fontWeight: "bold", textDecoration: "none" }}>اطلب محصولك الآن</a>
          <a href="https://wa.me/905550654473" style={{ background: "#25D366", color: "white", padding: "12px 24px", borderRadius: 8, fontWeight: "bold", textDecoration: "none" }}>واتساب مباشر</a>
        </div>
      </section>
            <section style={{ padding: "30px 16px", maxWidth: 1100, margin: "0 auto" }}>
        <h2 style={{ textAlign: "center", fontSize: 26, margin: "0 0 24px" }}>محاصيلنا الرئيسية</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))", gap: 20 }}>
          {crops.map((item) => (
            <div key={item.id} style={{ background: "white", borderRadius: 12, overflow: "hidden", boxShadow: "0 4px 20px rgba(0,0,0,0.1)", textAlign: "center", paddingBottom: 16 }}>
              <img src={item.img} alt={item.name} style={{ width: "100%", height: 200, objectFit: "cover" }} />
              <h3 style={{ fontSize: 20, margin: "14px 0 8px" }}>{item.name}</h3>
              <p style={{ color: "#555", fontSize: 14, padding: "0 14px", minHeight: 40 }}>{item.desc}</p>
              <a href={`/order?product=${item.id}`} style={{ display: "inline-block", background: "#1a5c2a", color: "white", padding: "10px 22px", borderRadius: 8, fontWeight: "bold", textDecoration: "none", marginTop: 8 }}>اطلب الآن</a>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
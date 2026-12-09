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
      </div>
      <a href={"https://wa.me/905550654473?text=" + encodeURIComponent("أريد عرض منتج على موقع سودان أغرو\n\nاسمي:\nنوع المنتج: محصول / معدات / سماد / أرض\nاسم المنتج:\nالكمية المتوفرة:\nالسعر:\nالمدينة:\nصور المنتج:")} target="_blank" style={{ display: "block", textAlign: "center", background: "#f59e0b", color: "#fff", padding: 14, borderRadius: 8, marginTop: 12, fontWeight: "bold", textDecoration: "none" }}>اعرض منتجك - للتجار والمزارعين</a>
<section style={{ padding: 20, background: "#f0fdf4", borderRadius: 12, marginTop: 16 }}><h2>الأسعار اليوم</h2><p>آخر تحديث: اليوم</p><p>سمسم أبيض: ___ دولار / طن</p><p>سمسم أحمر: ___ دولار / طن</p><p>صمغ عربي: ___ دولار / طن</p><p>كركدي: ___ دولار / طن</p><p>فول سوداني: ___ دولار / طن</p></section>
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
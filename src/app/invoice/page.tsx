"use client";
import { useEffect, useState } from "react";
import { crops, WHATSAPP_NUMBER } from "../products";

const items = [
  { id: "white-sesame", name: "السمسم الأبيض" },
  { id: "red-sesame", name: "السمسم الأحمر" },
  { id: "gum-arabic", name: "الصمغ العربي" },
  { id: "peanuts", name: "الفول السوداني" },
  { id: "hibiscus", name: "الكركديه" },
  { id: "baobab", name: "الباوباب" },
];

const priceOf = (id: string) => crops.find((c) => c.id === id)?.price ?? 0;

export default function InvoicePage() {
  const [buyer, setBuyer] = useState("");
  const [country, setCountry] = useState("");
  const [phone, setPhone] = useState("");
  const [productId, setProductId] = useState(items[0].id);
  const [qty, setQty] = useState(1);
  const [price, setPrice] = useState(priceOf(items[0].id));

  // كانت تُحسب في كل render: الرقم يتغير مع كل حرف تكتبه، ويسبب خطأ hydration
  const [invoiceNo, setInvoiceNo] = useState("");
  const [today, setToday] = useState("");
  const [year, setYear] = useState("");
  useEffect(() => {
    const now = new Date();
    setInvoiceNo(`INV-${now.getFullYear()}-${Math.floor(Math.random() * 9000) + 1000}`);
    setToday(now.toLocaleDateString("ar-EG"));
    setYear(String(now.getFullYear()));
  }, []);

  const product = items.find((i) => i.id === productId)?.name ?? "";
  const total = qty * price;

  const onProductChange = (id: string) => {
    setProductId(id);
    setPrice(priceOf(id)); // السعر يتبع المحصول (يمكن تعديله يدوياً بعدها)
  };

  const handlePrint = () => {
    if (!buyer.trim() || !country.trim() || !phone.trim() || qty <= 0) {
      alert("من فضلك أكمل بيانات المشتري والكمية قبل الطباعة");
      return;
    }
    window.print();
  };

  const field = { padding: 12, borderRadius: 8, border: "1px solid #ddd" } as const;

  return (
    <div dir="rtl" style={{ background: "#f5f1e8", minHeight: "100vh", padding: 16, fontFamily: "sans-serif" }}>
      {/* إخفاء الأزرار والقائمة العلوية عند الطباعة */}
      <style>{`@media print { .no-print { display: none !important; } body { background: white; } }`}</style>

      <div style={{ maxWidth: 800, margin: "0 auto", background: "white", borderRadius: 16, overflow: "hidden", boxShadow: "0 4px 20px rgba(0,0,0,0.1)" }}>
        <div style={{ padding: 24, textAlign: "center", borderBottom: "3px solid #1a5c2a" }}>
          <img src="/images/logo.png" alt="Sudan Agro" style={{ height: 110, objectFit: "contain" }} />
          <h1 style={{ color: "#1a5c2a", margin: "12px 0 4px", fontSize: 26 }}>فاتورة / Invoice</h1>
          <p style={{ color: "#888", margin: 0 }}>MONEEB GLOBAL - SUDAN AGRO</p>
        </div>

        <div style={{ padding: 24 }}>
          <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12, marginBottom: 20 }}>
            <div>
              <p><b>رقم الفاتورة:</b> {invoiceNo}</p>
              <p><b>التاريخ:</b> {today}</p>
            </div>
            <div>
              <p><b>البائع:</b> MONEEB GLOBAL - سودان أجرو</p>
              <p><b>واتساب:</b> {WHATSAPP_NUMBER}</p>
            </div>
          </div>

          <h3 style={{ color: "#1a5c2a" }}>بيانات المشتري</h3>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 20 }}>
            <input placeholder="اسم المشتري *" value={buyer} onChange={(e) => setBuyer(e.target.value)} style={field} />
            <input placeholder="الدولة *" value={country} onChange={(e) => setCountry(e.target.value)} style={field} />
            <input placeholder="رقم الواتساب *" value={phone} onChange={(e) => setPhone(e.target.value)} style={field} />
            <select value={productId} onChange={(e) => onProductChange(e.target.value)} style={field}>
              {items.map((i) => (<option key={i.id} value={i.id}>{i.name}</option>))}
            </select>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 20 }}>
            <label>الكمية (طن)
              <input type="number" min={1} value={qty} onChange={(e) => setQty(Number(e.target.value) || 0)} style={{ ...field, width: "100%", marginTop: 6 }} />
            </label>
            <label>السعر للطن (SDG)
              <input type="number" min={0} value={price} onChange={(e) => setPrice(Number(e.target.value) || 0)} style={{ ...field, width: "100%", marginTop: 6 }} />
            </label>
          </div>

          <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: 20 }}>
            <thead>
              <tr style={{ background: "#1a5c2a", color: "white" }}>
                <th style={{ padding: 12 }}>المحصول</th>
                <th style={{ padding: 12 }}>الكمية</th>
                <th style={{ padding: 12 }}>السعر</th>
                <th style={{ padding: 12 }}>الإجمالي</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ textAlign: "center", borderBottom: "1px solid #eee" }}>
                <td style={{ padding: 12 }}>{product}</td>
                <td style={{ padding: 12 }}>{qty} طن</td>
                <td style={{ padding: 12 }}>{price.toLocaleString("en-US")} SDG</td>
                <td style={{ padding: 12, fontWeight: "bold", color: "#1a5c2a" }}>{total.toLocaleString("en-US")} SDG</td>
              </tr>
            </tbody>
          </table>

          <div style={{ textAlign: "left", background: "#f0f7f0", padding: 16, borderRadius: 12, marginBottom: 20 }}>
            <p style={{ fontSize: 18, margin: 0 }}><b>الإجمالي الكلي: {total.toLocaleString("en-US")} SDG</b></p>
            <p style={{ color: "#666", margin: "8px 0 0" }}>طريقة الدفع: Pi / تحويل - التتبع متاح من الشراء حتى الشحن إلى بورتسودان</p>
          </div>

          <button className="no-print" onClick={handlePrint} style={{ width: "100%", padding: 14, background: "#1a5c2a", color: "white", border: "none", borderRadius: 10, fontSize: 16, fontWeight: "bold", cursor: "pointer" }}>
            طباعة الفاتورة / Print
          </button>
          <p style={{ textAlign: "center", color: "#888", fontSize: 12, marginTop: 12 }}>MONEEB GLOBAL © {year} | جميع الحقوق محفوظة</p>
        </div>
      </div>
    </div>
  );
}

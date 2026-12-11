"use client";
import { useState } from "react";

export default function InvoicePage() {
  const [buyer, setBuyer] = useState("");
  const [country, setCountry] = useState("");
  const [phone, setPhone] = useState("");
  const [product, setProduct] = useState("السمسم الأبيض");
  const [qty, setQty] = useState(1);
  const [price, setPrice] = useState(32500);

  const total = qty * price;
  const invoiceNo = "INV-" + new Date().getFullYear() + "-" + String(Math.floor(Math.random() * 9000) + 1000);
  const today = new Date().toLocaleDateString("ar-EG");

  return (
    <div dir="rtl" style={{ background: "#f5f1e8", minHeight: "100vh", padding: 16, fontFamily: "sans-serif" }}>
      <div style={{ maxWidth: 800, margin: "0 auto", background: "white", borderRadius: 16, overflow: "hidden", boxShadow: "0 4px 20px rgba(0,0,0,0.1)" }}>
        {/* هيدر الفاتورة - أبيض للطباعة */}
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
              <p><b>واتساب:</b> 905550654473</p>
            </div>
          </div>

          {/* بيانات المشتري */}
          <h3 style={{ color: "#1a5c2a" }}>بيانات المشتري</h3>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 20 }}>
            <input placeholder="اسم المشتري *" value={buyer} onChange={(e) => setBuyer(e.target.value)} style={{ padding: 12, borderRadius: 8, border: "1px solid #ddd" }} />
            <input placeholder="الدولة *" value={country} onChange={(e) => setCountry(e.target.value)} style={{ padding: 12, borderRadius: 8, border: "1px solid #ddd" }} />
            <input placeholder="رقم الواتساب *" value={phone} onChange={(e) => setPhone(e.target.value)} style={{ padding: 12, borderRadius: 8, border: "1px solid #ddd" }} />
            <select value={product} onChange={(e) => setProduct(e.target.value)} style={{ padding: 12, borderRadius: 8, border: "1px solid #ddd" }}>
              <option>السمسم الأبيض</option>
              <option>السمسم الأحمر</option>
              <option>الصمغ العربي</option>
              <option>الفول السوداني</option>
              <option>الكركديه</option>
              <option>الباوباب</option>
            </select>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 20 }}>
            <label>الكمية (طن)
              <input type="number" min={1} value={qty} onChange={(e) => setQty(Number(e.target.value))} style={{ width: "100%", padding: 12, borderRadius: 8, border: "1px solid #ddd", marginTop: 6 }} />
            </label>
            <label>السعر للطن (SDG)
              <input type="number" value={price} onChange={(e) => setPrice(Number(e.target.value))} style={{ width: "100%", padding: 12, borderRadius: 8, border: "1px solid #ddd", marginTop: 6 }} />
            </label>
          </div>

          {/* جدول الفاتورة */}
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
                <td style={{ padding: 12 }}>{price.toLocaleString()} SDG</td>
                <td style={{ padding: 12, fontWeight: "bold", color: "#1a5c2a" }}>{total.toLocaleString()} SDG</td>
              </tr>
            </tbody>
          </table>

          <div style={{ textAlign: "left", background: "#f0f7f0", padding: 16, borderRadius: 12, marginBottom: 20 }}>
            <p style={{ fontSize: 18, margin: 0 }}><b>الإجمالي الكلي: {total.toLocaleString()} SDG</b></p>
            <p style={{ color: "#666", margin: "8px 0 0" }}>طريقة الدفع: Pi / تحويل - التتبع متاح من الشراء حتى الشحن إلى بورتسودان</p>
          </div>

          <button onClick={() => window.print()} style={{ width: "100%", padding: 14, background: "#1a5c2a", color: "white", border: "none", borderRadius: 10, fontSize: 16, fontWeight: "bold", cursor: "pointer" }}>
            طباعة الفاتورة / Print
          </button>
          <p style={{ textAlign: "center", color: "#888", fontSize: 12, marginTop: 12 }}>MONEEB GLOBAL © 2024 | جميع الحقوق محفوظة</p>
        </div>
      </div>
    </div>
  );
}
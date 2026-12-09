"use client";
import { useState } from "react";
export default function OrderPage() {
  const params = new URLSearchParams(typeof window !== "undefined" ? window.location.search : "");
  const product = params.get("product") || "";
  const names: Record<string, string> = {
    "white-sesame": "سمسم أبيض",
    "red-sesame": "سمسم أحمر",
    "gum-arabic": "صمغ عربي",
    "hibiscus": "كركديه",
    "peanuts": "فول سوداني",
    "baobab": "تبلدي",
    "lobia": "عدسية / لوبيا",
    "senna": "سنامكي",
    "dried-lemon": "ليمون مجفف",
    "urea": "يوريا 46",
    "npk": "سماد NPK",
    "dap": "سماد DAP",
    "tractor": "تراكتور",
    "harvester": "حصادة",
    "pump": "مضخة",
    "gedaref": "أرض القضارف - 100 فدان",
    "gezira": "أرض الجزيرة - 50 فدان",
    "northern": "أرض الشمالية - 200 فدان",
  };
  const productName = names[product] || product || "استفسار عام"
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [qty, setQty] = useState("1");
  const unit = product.includes("tractor") || product.includes("harvester") || product.includes("pump") ? "قطعة" : product.includes("gedaref") || product.includes("gezira") || product.includes("northern") ? "فدان" : "طن";
const isValid = name.trim() !== "" && phone.trim().length >= 9 && qty.trim() !== "" && Number(qty) > 0;
const send = () => {
  if (!isValid) { alert("من فضلك أكمل كل الخانات: الاسم + رقم الواتساب + الكمية"); return; }
  const msg = `طلب جديد من موقع سودان اغرو\n\nالمنتج: ${productName}\nالكمية: ${qty} ${unit}\nاسم الزبون: ${name}\nرقم الزبون: ${phone}`;
  window.open(`https://wa.me/905550654473?text=${encodeURIComponent(msg)}`, "_blank");
};
  };
  return (
    <main dir="rtl" style={{ padding: 20, fontFamily: "Arial", maxWidth: 500, margin: "0 auto" }}>
      <h1 style={{ textAlign: "center" }}>اطلب الآن</h1>
      <p style={{ textAlign: "center" }}>المنتج: {productName}</p>
      <label>الاسم الكامل</label>
      <input value={name} onChange={(e) => setName(e.target.value)} style={{ display: "block", width: "100%", padding: 10, margin: "8px 0 16px", borderRadius: 8, border: "1px solid #ddd" }} />
      <label>رقم الواتساب</label>
      <input value={phone} onChange={(e) => setPhone(e.target.value)} style={{ display: "block", width: "100%", padding: 10, margin: "8px 0 16px", borderRadius: 8, border: "1px solid #ddd" }} />
      <label>الكمية</label>
      <input value={qty} onChange={(e) => setQty(e.target.value)} style={{ display: "block", width: "100%", padding: 10, margin: "8px 0 16px", borderRadius: 8, border: "1px solid #ddd" }} />
      <button onClick={send} disabled={!isValid} style={{ width: "100%", background: "#16a34a",opacity: isValid ? 1 : 0.5, color: "#fff", padding: 12, borderRadius: 8, border: "none", fontSize: 16 }}>إرسال الطلب عبر واتساب</button>
      {!isValid && <p style={{ color: "red", textAlign: "center" }}>من فضلك أكمل كل الخانات: الاسم + رقم الواتساب + الكمية</p>}
    </main>
  );
}
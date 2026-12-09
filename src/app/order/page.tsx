"use client";
import { useSearchParams } from "next/navigation";
import { useState, Suspense } from "react";

const names: Record<string, string> = {
  "white-sesame": "سمسم أبيض",
  "red-sesame": "سمسم أحمر",
  "gum-arabic": "صمغ عربي",
  "hibiscus": "كركدي",
  "peanuts": "فول سوداني",
  "baobab": "تبلدي",
  "lobia": "لوبيا",
  "senna": "سنا",
  "dried-lemon": "ليمون مجفف",
  "urea": "سماد يوريا",
  "npk": "سماد NPK",
  "dap": "سماد DAP",
  "tractor": "تراكتور",
  "harvester": "حصادة",
  "pump": "مضخة مياه",
  "gedaref": "أرض القضارف",
  "gezira": "أرض الجزيرة",
  "northern": "أرض الشمالية - 200 فدان",
};

function OrderForm() {
  const params = useSearchParams();
  const product = params.get("product") || "";
  const productName = names[product] || product || "استفسار عام";
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [qty, setQty] = useState("1");

  const unit =
    product.includes("tractor") ||
    product.includes("harvester") ||
    product.includes("pump")
      ? "قطعة"
      : product.includes("gedaref") ||
        product.includes("gezira") ||
        product.includes("northern")
      ? "فدان"
      : "طن";

  const isValid =
    name.trim() !== "" &&
    phone.trim().length >= 9 &&
    qty.trim() !== "" &&
    Number(qty) > 0;

  const send = () => {
    if (!isValid) {
      alert("من فضلك أكمل كل الخانات: الاسم + رقم الواتساب + الكمية");
      return;
    }
    const msg = `طلب جديد من موقع سودان اغرو\n\nالمنتج: ${productName}\nالكمية: ${qty} ${unit}\nاسم الزبون: ${name}\nرقم الزبون: ${phone}`;
    window.open(
      `https://wa.me/905550654473?text=${encodeURIComponent(msg)}`,
      "_blank"
    );
  };

  return (
    <main dir="rtl" style={{ maxWidth: 600, margin: "0 auto", padding: 20 }}>
      <h1>اطلب الآن</h1>
      <p>المنتج: {productName}</p>

      <label>الاسم الكامل</label>
      <input
        dir="rtl"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="اكتب اسمك الكامل"
        style={{ width: "100%", padding: 12, marginBottom: 12 }}
      />

      <label>رقم الواتساب</label>
      <input
        type="tel"
        dir="ltr"
        inputMode="numeric"
        value={phone}
        onChange={(e) => setPhone(e.target.value.replace(/[^0-9+]/g, ""))}
        placeholder="05XXXXXXXX"
        style={{ width: "100%", padding: 12, marginBottom: 12, textAlign: "left" }}
      />

      <label>الكمية</label>
      <input
        type="number"
        dir="ltr"
        inputMode="numeric"
        min="1"
        value={qty}
        onChange={(e) => setQty(e.target.value)}
        placeholder="1"
        style={{ width: "100%", padding: 12, marginBottom: 12, textAlign: "left" }}
      />

      <button
        onClick={send}
        disabled={!isValid}
        style={{
          width: "100%",
          background: "#16a34a",
          opacity: isValid ? 1 : 0.5,
          color: "#fff",
          padding: 12,
          border: "none",
          borderRadius: 8,
          fontSize: 16,
          cursor: isValid ? "pointer" : "not-allowed",
        }}
      >
        إرسال عبر واتساب
      </button>

      {!isValid && (
        <p style={{ color: "red", textAlign: "center" }}>
          من فضلك أكمل كل الخانات: الاسم + رقم الواتساب + الكمية
        </p>
      )}
    </main>
  );
}

export default function OrderPage() {
  return (
    <Suspense>
      <OrderForm />
    </Suspense>
  );
}
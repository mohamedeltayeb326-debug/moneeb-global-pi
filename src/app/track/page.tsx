"use client";
import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

// المراحل الستة الثابتة
const STAGES = [
  { title: "شراء من المزارع", desc: "تم شراء محصولك من المزارع وتأكيد الطلب" },
  { title: "فحص الجودة", desc: "شحنتك بتتفحص الآن للتأكد من الجودة" },
  { title: "تعبئة", desc: "شحنتك بتتعبأ الآن في عبوات مخصصة للتصدير" },
  { title: "نقل داخلي", desc: "شحنتك في الطريق الآن داخل السودان" },
  { title: "وصول بورسودان", desc: "شحنتك وصلت بورسودان وجاهزة للشحن" },
  { title: "شحن دولي", desc: "شحنتك اتشحنت وهي في طريقها للميناء العالمي" },
];

function TrackPageContent() {
  const searchParams = useSearchParams();
  const code = searchParams.get("code") || "";
  const [shipment, setShipment] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    async function fetchShipment() {
      if (!code) {
        setLoading(false);
        return;
      }
      const { data, error } = await supabase
        .from("shipments")
        .select("*")
        .eq("code", code)
        .single();

      if (error || !data) {
        setNotFound(true);
      } else {
        setShipment(data);
      }
      setLoading(false);
    }
    fetchShipment();
  }, [code]);

  if (!code) {
    return (
      <div style={{ textAlign: "center", padding: "50px" }}>
        <h2>تتبع شحنتك</h2>
        <p>اكتب كود التتبع بتاعك، مثال: SD-48291</p>
        <form action="/track" method="get">
          <input
            name="code"
            placeholder="SD-48291"
            style={{ padding: "12px", fontSize: "18px", textAlign: "center", borderRadius: "8px", border: "1px solid #ccc" }}
          />
          <br /><br />
          <button style={{ padding: "12px 30px", fontSize: "18px", background: "#16a34a", color: "#fff", border: "none", borderRadius: "8px", cursor: "pointer" }}>
            تتبع
          </button>
        </form>
      </div>
    );
  }

  if (loading) {
    return <div style={{ textAlign: "center", padding: "50px" }}>جاري تحميل شحنتك...</div>;
  }

  if (notFound) {
    return (
      <div style={{ textAlign: "center", padding: "50px" }}>
        <h2>كود غير صحيح</h2>
        <p>تأكد من الكود اللي وصلك على واتساب، مثال: SD-48291</p>
        <a href="/track">جرب كود تاني</a>
      </div>
    );
  }

  const currentStage = shipment.current_stage || 0;

  return (
    <div style={{ maxWidth: "600px", margin: "0 auto", padding: "20px", direction: "rtl" }}>
      <h2 style={{ textAlign: "center" }}>تتبع شحنتك</h2>
      <p style={{ textAlign: "center" }}>كود التتبع: <b>{shipment.code}</b></p>

      <div style={{ background: "#f0fdf4", border: "1px solid #16a34a", borderRadius: "12px", padding: "20px", textAlign: "center" }}>
        <p style={{ color: "#666", margin: 0 }}>المحصول</p>
        <h3 style={{ margin: "5px 0" }}>{shipment.crop_name}</h3>
        <hr />
        <p style={{ color: "#666", margin: 0 }}>المرحلة الحالية</p>
        <h2 style={{ color: "#16a34a", margin: "10px 0" }}>{STAGES[currentStage]?.title}</h2>
        <p>{STAGES[currentStage]?.desc}</p>
      </div>

      <div style={{ marginTop: "20px" }}>
        {STAGES.map((stage, index) => {
          const done = index < currentStage;
          const active = index === currentStage;
          return (
            <div key={index} style={{ display: "flex", alignItems: "center", gap: "10px", padding: "12px", background: active ? "#e8f5e9" : "#fff", border: "1px solid #eee", borderRadius: "8px", marginBottom: "8px" }}>
              <span style={{ width: "28px", height: "28px", borderRadius: "50%", background: done || active ? "#16a34a" : "#ddd", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>
                {done ? "✓" : index + 1}
              </span>
              <span style={{ fontWeight: active ? "bold" : "normal" }}>{stage.title}</span>
            </div>
          );
        })}
      </div>

      <p style={{ textAlign: "center", color: "#888", fontSize: "14px", marginTop: "20px" }}>
        لو عندك أي استفسار، تواصل معنا على واتساب
      </p>
    </div>
  );
}

export default function TrackPage() {
  return (
    <Suspense fallback={<div style={{ textAlign: "center", padding: "50px" }}>جاري تحميل التتبع...</div>}>
      <TrackPageContent />
    </Suspense>
  );
}
"use client";

export const dynamic = "force-dynamic";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams, useParams, useRouter } from "next/navigation";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || "https://placeholder.supabase.co",
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "placeholder-key"
);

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
  const params = useParams();
  const router = useRouter();
  const [inputCode, setInputCode] = useState("");

  // الكود بيجي من الرابط /track/SD-48291 أو من ?code=SD-48291
  const code = (params.id as string) || searchParams.get("code") || "";

  const [shipment, setShipment] = useState<any>(null);
  const [escrow, setEscrow] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    async function fetchData() {
      if (!code) { setLoading(false); return; }
      const { data } = await supabase.from("shipments").select("*").eq("code", code).single();
      if (!data) { setNotFound(true); setLoading(false); return; }
      setShipment(data);
      const { data: esc } = await supabase.from("escrow_payments").select("*").eq("shipment_code", code).order("percent", { ascending: false });
      if (esc) setEscrow(esc);
      setLoading(false);
    }
    fetchData();
  }, [code]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputCode.trim()) return;
    router.push(`/track/${inputCode.trim()}`);
  };

  if (!code) {
    return (
      <div style={{ textAlign: "center", padding: "50px", direction: "rtl" }}>
        <h2>تتبع شحنتك</h2>
        <p>اكتب كود التتبع بتاعك، مثال: SD-48291</p>
        <form onSubmit={handleSearch}>
          <input
            value={inputCode}
            onChange={(e) => setInputCode(e.target.value)}
            placeholder="SD-48291"
            style={{ padding: "12px", fontSize: "18px", textAlign: "center", borderRadius: "8px", border: "1px solid #ccc" }}
          />
          <br /><br />
          <button type="submit" style={{ padding: "12px 30px", fontSize: "18px", background: "#16a34a", color: "#fff", border: "none", borderRadius: "8px", cursor: "pointer" }}>تتبع</button>
        </form>
        <p style={{ marginTop: 20 }}>
          <a href="/track/SD-48291" style={{ color: "#16a34a" }}>جرب مثال: SD-48291</a>
        </p>
      </div>
    );
  }

  if (loading) return <div style={{ textAlign: "center", padding: "50px" }}>جاري تحميل شحنتك...</div>;

  if (notFound) {
    return (
      <div style={{ textAlign: "center", padding: "50px", direction: "rtl" }}>
        <h2>كود غير صحيح</h2>
        <p>تأكد من الكود اللي وصلك على واتساب، مثال: SD-48291</p>
        <p>الكود اللي جربته: <b>{code}</b></p>
        <a href="/track" style={{ color: "#16a34a" }}>جرب كود تاني</a>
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
        <p style={{ color: "#666", fontSize: "14px", marginTop: "10px" }}>نتابع شحنتك معاك خطوة بخطوة، ونبلغك بأي جديد</p>
      </div>

      <div style={{ background: "#eff6ff", border: "1px solid #3b82f6", borderRadius: "12px", padding: "20px", marginTop: "20px", textAlign: "center" }}>
        <h3 style={{ marginTop: 0 }}>🤝 التتبع للاطمئنان</h3>
        <p style={{ color: "#444", fontSize: "15px" }}>هدف التتبع هنا إنك تكون مطمن على شحنتك، وتشوفها وين وصلت، من غير أي ضغط بمواعيد ثابتة</p>
        <p style={{ color: "#666", fontSize: "14px" }}>لو حصل أي تأخير أو تغيير، بنبلغك ونتفق معاك على الحل المناسب</p>
      </div>

      {escrow.length > 0 && (
        <div style={{ background: "#fffbeb", border: "1px solid #f59e0b", borderRadius: "12px", padding: "20px", marginTop: "20px" }}>
          <h3 style={{ textAlign: "center", marginTop: 0 }}>الدفع على مراحل - حسب الاتفاق</h3>
          <p style={{ textAlign: "center", color: "#666", fontSize: "14px" }}>الدفع بيتم على مراحل حسب ما اتفقنا، والضمان الكامل اختياري للي يطلبه</p>
          {escrow.map((e: any) => (
            <div key={e.id} style={{ display: "flex", justifyContent: "space-between", padding: "10px", background: "#fff", border: "1px solid #eee", borderRadius: "8px", marginBottom: "8px" }}>
              <span>{e.stage === "agreement" ? "30% عند الاتفاق" : e.stage === "shipping" ? "40% عند الشحن من بورسودان" : "30% عند الوصول"} - {e.percent}%</span>
              <span style={{ fontWeight: "bold", color: e.status === "released" ? "#16a34a" : "#b45309" }}>
                {e.status === "released" ? "تم ✓" : e.status === "refunded" ? "تم الاسترجاع" : "حسب الاتفاق"}
              </span>
            </div>
          ))}
        </div>
      )}

      <div style={{ marginTop: "20px" }}>
        {STAGES.map((stage, index) => {
          const done = index < currentStage;
          const active = index === currentStage;
          return (
            <div key={index} style={{ display: "flex", alignItems: "center", gap: "10px", padding: "12px", background: active ? "#e8f5e9" : "#fff", border: "1px solid #eee", borderRadius: "8px", marginBottom: "8px" }}>
              <span style={{ width: "28px", height: "28px", borderRadius: "50%", background: done || active ? "#16a34a" : "#ddd", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>{done ? "✓" : index + 1}</span>
              <span style={{ fontWeight: active ? "bold" : "normal" }}>{stage.title}</span>
            </div>
          );
        })}
      </div>

      <p style={{ textAlign: "center", color: "#888", fontSize: "14px", marginTop: "20px" }}>لو عندك أي استفسار، تواصل معنا على واتساب</p>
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
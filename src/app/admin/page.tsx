"use client";
export const dynamic = "force-dynamic";
import { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || "https://placeholder.supabase.co",
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "placeholder-key"
);

const STAGES = ["شراء من المزارع", "فحص الجودة", "تعبئة", "نقل داخلي", "وصول بورسودان", "شحن دولي"];

type Shipment = { id: string; tracking_code: string; crop_name: string; current_stage: number };

export default function AdminPage() {
  const [list, setList] = useState<Shipment[]>([]);
  const [code, setCode] = useState("");
  const [crop, setCrop] = useState("");

  async function load() {
    const { data } = await supabase.from("shipments").select("*").order("created_at", { ascending: false });
    if (data) setList(data);
  }
  useEffect(() => { load(); }, []);

  async function add() {
    if (!code || !crop) return alert("اكتب الكود واسم المحصول");
    await supabase.from("shipments").insert({ tracking_code: code, crop_name: crop, current_stage: 1 });
    setCode(""); setCrop(""); load();
  }

  async function updateStage(id: string, newStage: number) {
    await supabase.from("shipments").update({ current_stage: newStage }).eq("id", id);
    load();
  }

  return (
    <div dir="rtl" style={{ maxWidth: 700, margin: "40px auto", padding: 20, fontFamily: "sans-serif" }}>
      <h1>لوحة تحكم الشحنات - انت بس</h1>
      <div style={{ background: "#f1f5f9", padding: 16, borderRadius: 12, marginBottom: 20 }}>
        <h3>إضافة شحنة جديدة</h3>
        <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="كود التتبع - مثال SD-48292" style={{ padding: 10, width: "45%", marginLeft: 8 }} />
        <input value={crop} onChange={(e) => setCrop(e.target.value)} placeholder="اسم المحصول - مثال سمسم أبيض" style={{ padding: 10, width: "45%" }} />
        <br /><button onClick={add} style={{ padding: 10, marginTop: 10, background: "#16a34a", color: "#fff", border: "none", borderRadius: 8 }}>إضافة شحنة</button>
      </div>
      {list.map((s) => (
        <div key={s.id} style={{ border: "1px solid #ddd", padding: 16, borderRadius: 12, marginBottom: 12 }}>
          <b>{s.crop_name}</b> - الكود: {s.tracking_code} - المرحلة الحالية: <b>{STAGES[s.current_stage - 1]}</b>
          <div style={{ marginTop: 10, display: "flex", gap: 6, flexWrap: "wrap" }}>
            {STAGES.map((name, i) => (
              <button key={name} onClick={() => updateStage(s.id, i + 1)} style={{ padding: "6px 10px", borderRadius: 8, border: "1px solid #ccc", background: i + 1 === s.current_stage ? "#16a34a" : "#fff", color: i + 1 === s.current_stage ? "#fff" : "#000" }}>{name}</button>
            ))}
          </div>
          <div style={{ marginTop: 8, fontSize: 13, color: "#666" }}>رابط العميل: /track?code={s.tracking_code}</div>
        </div>
      ))}
    </div>
  );
}
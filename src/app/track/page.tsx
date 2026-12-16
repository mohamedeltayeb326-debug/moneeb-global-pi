"use client";

export const dynamic = "force-dynamic";

import { useEffect, useState, Suspense } from "react";
import Link from "next/link";
import { useSearchParams, useParams, useRouter } from "next/navigation";
import { t, type Dict } from "../translations";
import { useLang } from "../LangProvider";
import { WHATSAPP_NUMBER } from "../products";
import { nameOf } from "../productNames";

type Tracking = { code: string; productId?: string; productName?: string; quantity?: number; unit?: string; stage: number; paidAt?: string | null };
type Status = "idle" | "loading" | "ready" | "notfound" | "error";

const STAGE_COUNT = 6;

function readCode(raw: string | string[] | undefined, fallback: string | null) {
  const value = (Array.isArray(raw) ? raw[0] : raw) || fallback || "";
  try { return decodeURIComponent(value).trim(); } catch { return value.trim(); }
}

function TrackContent() {
  const { lang } = useLang();
  const tr = t[lang];
  const searchParams = useSearchParams();
  const params = useParams<{ id?: string }>();
  const router = useRouter();
  const [inputCode, setInputCode] = useState("");
  const code = readCode(params?.id, searchParams.get("code"));

  const [data, setData] = useState<Tracking | null>(null);
  const [status, setStatus] = useState<Status>("idle");

  useEffect(() => {
    if (!code) { setStatus("idle"); return; }
    let cancelled = false;
    setStatus("loading"); setData(null);
    fetch(`/api/track/${encodeURIComponent(code)}`, { cache: "no-store" })
      .then(async (r) => {
        if (cancelled) return;
        if (r.status === 404) { setStatus("notfound"); return; }
        if (!r.ok) { setStatus("error"); return; }
        setData((await r.json()) as Tracking); setStatus("ready");
      })
      .catch(() => { if (!cancelled) setStatus("error"); });
    return () => { cancelled = true; };
  }, [code]);

  const search = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputCode.trim()) router.push(`/track/${encodeURIComponent(inputCode.trim())}`);
  };

  const stageTitle = (i: number) => tr[`st${i + 1}` as keyof Dict];
  const stageDesc = (i: number) => tr[`sd${i + 1}` as keyof Dict];

  if (!code) {
    return (
      <div className="container narrow section center">
        <h1 style={{ color: "var(--g800)" }}>{tr.trTitle}</h1>
        <p className="muted">{tr.trAsk}</p>
        <form onSubmit={search} className="form" style={{ alignItems: "center" }}>
          <input dir="ltr" value={inputCode} onChange={(e) => setInputCode(e.target.value)} placeholder="SD-48291"
            style={{ padding: 12, fontSize: 18, textAlign: "center", borderRadius: 10, border: "1px solid #cfdad2", width: "100%", maxWidth: 320 }} />
          <button type="submit" className="btn btn-primary">{tr.trBtn}</button>
        </form>
      </div>
    );
  }

  if (status === "idle" || status === "loading") return <div className="container section center muted">{tr.trLoading}</div>;

  if (status === "error") {
    return (
      <div className="container narrow section center">
        <h2>{tr.trErrT}</h2><p className="muted">{tr.trErrD}</p>
        <Link href="/track" className="link">{tr.trBack}</Link>
      </div>
    );
  }

  if (status === "notfound" || !data) {
    return (
      <div className="container narrow section center">
        <h2>{tr.trNfT}</h2><p className="muted">{tr.trNfD}</p>
        <p>{tr.trTried} <b dir="ltr">{code}</b></p>
        <Link href="/track" className="link">{tr.trAgain}</Link>
      </div>
    );
  }

  const current = Math.min(Math.max(Number(data.stage) || 0, 0), STAGE_COUNT - 1);
  const product = data.productId ? nameOf(data.productId, lang) : data.productName ?? "";

  return (
    <div className="container narrow section">
      <h1 className="center" style={{ color: "var(--g800)" }}>{tr.trTitle}</h1>
      <p className="center">{tr.trCode} <b dir="ltr">{data.code}</b></p>

      <div className="panel panel-g">
        <p className="muted" style={{ margin: 0 }}>{tr.trCrop}</p>
        <h3 style={{ margin: "4px 0" }}>{product}{data.quantity ? ` — ${data.quantity}${data.unit === "ton" ? " t" : ""}` : ""}</h3>
        <hr />
        <p className="muted" style={{ margin: 0 }}>{tr.trStage}</p>
        <h2 style={{ color: "#16a34a", margin: "8px 0" }}>{stageTitle(current)}</h2>
        <p>{stageDesc(current)}</p>
        <p className="muted small">{tr.trCalm}</p>
      </div>

      <div className="panel panel-b">
        <h3 style={{ marginTop: 0 }}>{tr.trBoxT}</h3>
        <p>{tr.trBoxD1}</p>
        <p className="muted small" style={{ margin: 0 }}>{tr.trBoxD2}</p>
      </div>

      <div style={{ marginTop: 20 }}>
        {Array.from({ length: STAGE_COUNT }, (_, i) => (
          <div key={i} className={`stage ${i === current ? "active" : ""}`}>
            <span className={`dot ${i <= current ? "on" : ""}`}>{i < current ? "✓" : i + 1}</span>
            <span>{stageTitle(i)}</span>
          </div>
        ))}
      </div>

      <p className="center muted small" style={{ marginTop: 20 }}>
        <a className="link" href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer">{tr.trHelp}</a>
      </p>
    </div>
  );
}

export default function TrackPage() {
  return (<Suspense><TrackContent /></Suspense>);
}

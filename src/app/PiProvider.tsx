'use client';
import Script from 'next/script';
import { createContext, useCallback, useContext, useRef, useState } from 'react';

declare global {
  interface Window { Pi?: any }
}

export type PiUser = { uid: string; username: string };
type PayArgs = { amount: number; memo: string; metadata: Record<string, unknown> };
type PayResult = { paymentId: string; txid: string; trackingCode?: string; orderId?: string };

type PiCtx = {
  ready: boolean;
  busy: boolean;
  user: PiUser | null;
  token: () => string | null;
  signIn: () => Promise<PiUser | null>;
  pay: (a: PayArgs) => Promise<PayResult>;
};

const PiContext = createContext<PiCtx>({
  ready: false, busy: false, user: null,
  token: () => null,
  signIn: async () => null,
  pay: async () => { throw new Error('pi_unavailable'); },
});

const SANDBOX = process.env.NEXT_PUBLIC_PI_SANDBOX !== 'false';

async function post(url: string, body: unknown) {
  const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  if (!res.ok) throw new Error(`${url} failed (${res.status})`);
  return res.json().catch(() => ({}));
}

// Pi.authenticate قد لا يعود أبداً خارج Pi Browser، فنضع مهلة حتى لا يبقى الزر معطّلاً
function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('timeout')), ms);
    promise.then(
      (v) => { clearTimeout(timer); resolve(v); },
      (e) => { clearTimeout(timer); reject(e); },
    );
  });
}

// دفعة لم تكتمل في جلسة سابقة: نكملها إن كان لها txid وإلا نلغيها
function onIncompletePaymentFound(payment: any) {
  const paymentId = payment?.identifier;
  const txid = payment?.transaction?.txid;
  if (!paymentId) return;
  post(txid ? '/api/pi/complete' : '/api/pi/cancel', txid ? { paymentId, txid } : { paymentId }).catch(() => {});
}

export function PiProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);
  const [user, setUser] = useState<PiUser | null>(null);
  const token = useRef<string | null>(null);
  const inited = useRef(false);

  const onReady = () => {
    if (!window.Pi) return;
    if (!inited.current) {
      window.Pi.init({ version: '2.0', sandbox: SANDBOX });
      inited.current = true;
    }
    setReady(true);
  };

  const signIn = useCallback(async () => {
    if (!window.Pi) return null;
    setBusy(true);
    try {
      const auth = await withTimeout<any>(window.Pi.authenticate(['username', 'payments'], onIncompletePaymentFound), 30000);
      token.current = auth.accessToken;
      const u = { uid: auth.user.uid as string, username: auth.user.username as string };
      setUser(u);
      return u;
    } catch (e) {
      console.error('Pi sign-in failed', e);
      return null;
    } finally {
      setBusy(false);
    }
  }, []);

  const pay = useCallback((a: PayArgs) => new Promise<PayResult>((resolve, reject) => {
    if (!window.Pi || !token.current) return reject(new Error('not_signed_in'));
    window.Pi.createPayment(a, {
      onReadyForServerApproval: (paymentId: string) => {
        post('/api/pi/approve', { paymentId, accessToken: token.current }).catch(reject);
      },
      onReadyForServerCompletion: (paymentId: string, txid: string) => {
        post('/api/pi/complete', { paymentId, txid })
          .then((r) => resolve({ paymentId, txid, trackingCode: r.trackingCode, orderId: r.orderId }))
          .catch(reject);
      },
      onCancel: (paymentId: string) => {
        // نغلق الدفعة والطلب المعلّق على الخادم (نتجاهل أي خطأ)
        post('/api/pi/cancel', { paymentId }).catch(() => {});
        reject(new Error('cancelled'));
      },
      onError: (err: Error) => reject(err),
    });
  }), []);

  return (
    <PiContext.Provider value={{ ready, busy, user, token: () => token.current, signIn, pay }}>
      <Script src="https://sdk.minepi.com/pi-sdk.js" strategy="afterInteractive" onReady={onReady} />
      {children}
    </PiContext.Provider>
  );
}

export const usePi = () => useContext(PiContext);

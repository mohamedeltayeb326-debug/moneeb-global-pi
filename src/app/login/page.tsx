'use client';

import { FormEvent, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getSupabaseBrowserClient } from '@/lib/supabase/client';

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [checkingSession, setCheckingSession] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function checkExistingAdmin() {
      try {
        const supabase = getSupabaseBrowserClient();
        const {
          data: { user },
        } = await supabase.auth.getUser();

        if (isMounted && user && user.app_metadata?.role === 'admin') {
          router.replace('/admin/products');
          return;
        }
      } catch {
      } finally {
        if (isMounted) {
          setCheckingSession(false);
        }
      }
    }

    checkExistingAdmin();

    return () => {
      isMounted = false;
    };
  }, [router]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);

    try {
      const supabase = getSupabaseBrowserClient();
      const { error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error) {
        setErrorMsg('فشل تسجيل الدخول. تحقق من البريد الإلكتروني وكلمة السر.');
        setSubmitting(false);
        return;
      }

      router.push('/admin/products');
    } catch {
      setErrorMsg('حدث خطأ أثناء محاولة تسجيل الدخول. حاول مرة أخرى.');
      setSubmitting(false);
    }
  }

  if (checkingSession) {
    return (
      <div dir="rtl" lang="ar" className="flex min-h-screen items-center justify-center bg-stone-50 p-4">
        <div className="rounded-2xl border border-stone-200 bg-white px-6 py-4 text-sm text-stone-700">
          جاري التحقق من الجلسة...
        </div>
      </div>
    );
  }

  return (
    <div dir="rtl" lang="ar" className="flex min-h-screen items-center justify-center bg-stone-50 p-4 text-stone-900">
      <div className="w-full max-w-md rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
        <h1 className="text-xl font-bold text-emerald-800">تسجيل دخول المشرف</h1>
        <p className="mt-1 text-sm text-stone-600">
          أدخل بيانات حسابك للوصول إلى لوحة إدارة المحاصيل.
        </p>

        {errorMsg && (
          <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label htmlFor="email" className="mb-1 block text-sm font-medium text-stone-700">
              البريد الإلكتروني
            </label>
            <input
              id="email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-stone-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="password" className="mb-1 block text-sm font-medium text-stone-700">
              كلمة السر
            </label>
            <input
              id="password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border border-stone-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800 disabled:opacity-60"
          >
            {submitting ? 'جاري الدخول...' : 'تسجيل الدخول'}
          </button>
        </form>
      </div>
    </div>
  );
}
'use client';
import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { usePi } from './PiProvider';

export type Account = {
  piUsername: string; role: 'buyer' | 'supplier'; displayName: string; companyName: string | null;
  country: string; city: string | null; phone: string; email: string | null; businessType: string | null;
  crops: string[]; regions: string | null; about: string | null;
  identityVerified: boolean; qualityVerified: boolean; qualityRef: string | null; suspended: boolean;
};

type Ctx = { account: Account | null; isAdmin: boolean; loading: boolean; loaded: boolean; refresh: () => Promise<void> };
const AccountContext = createContext<Ctx>({ account: null, isAdmin: false, loading: false, loaded: false, refresh: async () => {} });

// يجلب حساب المستخدم (وهل هو مسؤول) من الخادم بعد تسجيل الدخول بـ Pi. الخادم هو من يحكم بالدور، لا المتصفح.
export function AccountProvider({ children }: { children: React.ReactNode }) {
  const { user, token } = usePi();
  const [account, setAccount] = useState<Account | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loaded, setLoaded] = useState(false);

  const refresh = useCallback(async () => {
    const tk = token();
    if (!tk) return;
    setLoading(true);
    try {
      const r = await fetch('/api/account', { headers: { Authorization: `Bearer ${tk}` }, cache: 'no-store' });
      if (r.ok) {
        const j = await r.json();
        setAccount((j.account as Account) ?? null);
        setIsAdmin(Boolean(j.isAdmin));
      }
    } catch {
      // نتجاهل: يبقى الحساب كما هو
    } finally {
      setLoading(false);
      setLoaded(true);
    }
  }, [token]);

  useEffect(() => {
    if (user) void refresh();
    else { setAccount(null); setIsAdmin(false); setLoaded(false); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.uid]);

  return <AccountContext.Provider value={{ account, isAdmin, loading, loaded, refresh }}>{children}</AccountContext.Provider>;
}

export const useAccount = () => useContext(AccountContext);

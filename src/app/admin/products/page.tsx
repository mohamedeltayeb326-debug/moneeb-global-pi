'use client';

import { FormEvent, useEffect, useState } from 'react';
import Link from 'next/link';
import { getSupabaseBrowserClient } from '@/lib/supabase/client';

interface AdminProduct {
  id: string;
  slug: string;
  name_ar: string;
  price_pi: number | string | null;
  image_url: string | null;
  sort_order: number | null;
}

export default function AdminProductsPage() {
  const [authChecking, setAuthChecking] = useState(true);
  const [isAuthorized, setIsAuthorized] = useState(false);

  const [products, setProducts] = useState<AdminProduct[]>([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const [editingProduct, setEditingProduct] = useState<AdminProduct | null>(null);
  const [pricePiInput, setPricePiInput] = useState<string>('');
  const [imageUrlInput, setImageUrlInput] = useState<string>('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function verifyAdminAndLoad() {
      try {
        setAuthChecking(true);
        setErrorMsg(null);

        const supabase = getSupabaseBrowserClient();
        const {
          data: { user },
          error: userError,
        } = await supabase.auth.getUser();

        if (userError || !user) {
          if (isMounted) {
            setIsAuthorized(false);
            setAuthChecking(false);
          }
          return;
        }

        const role = user.app_metadata?.role;
        if (role !== 'admin') {
          if (isMounted) {
            setIsAuthorized(false);
            setAuthChecking(false);
          }
          return;
        }

        if (isMounted) {
          setIsAuthorized(true);
          setAuthChecking(false);
          setLoading(true);
        }

        const { data, error } = await supabase
          .from('products')
          .select('id, slug, name_ar, price_pi, image_url, sort_order')
          .order('sort_order', { ascending: true });

        if (error) {
          throw error;
        }

        if (isMounted) {
          setProducts(data ?? []);
        }
      } catch (err) {
        if (isMounted) {
          setErrorMsg(
            err instanceof Error ? err.message : 'تعذر تحميل بيانات المحاصيل.'
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
          setAuthChecking(false);
        }
      }
    }

    verifyAdminAndLoad();

    return () => {
      isMounted = false;
    };
  }, []);

  function openEditModal(product: AdminProduct) {
    setSuccessMsg(null);
    setErrorMsg(null);
    setEditingProduct(product);
    setPricePiInput(
      product.price_pi === null || product.price_pi === undefined
        ? ''
        : String(product.price_pi)
    );
    setImageUrlInput(product.image_url ?? '');
  }

  function closeEditModal() {
    setEditingProduct(null);
    setPricePiInput('');
    setImageUrlInput('');
  }

  async function handleSaveEdit(e: FormEvent) {
    e.preventDefault();
    if (!editingProduct) return;

    try {
      setSaving(true);
      setErrorMsg(null);
      setSuccessMsg(null);

      const trimmedPrice = pricePiInput.trim();
      const parsedPrice =
        trimmedPrice === '' ? null : Number(trimmedPrice);

      if (parsedPrice !== null && Number.isNaN(parsedPrice)) {
        setErrorMsg('يرجى إدخال قيمة رقمية صحيحة للسعر بـ Pi.');
        setSaving(false);
        return;
      }

      const trimmedImage = imageUrlInput.trim();
      const normalizedImage = trimmedImage === '' ? null : trimmedImage;

      const supabase = getSupabaseBrowserClient();
      const { error } = await supabase
        .from('products')
        .update({
          price_pi: parsedPrice,
          image_url: normalizedImage,
        })
        .eq('id', editingProduct.id);

      if (error) {
        throw error;
      }

      setProducts((prev) =>
        prev.map((item) =>
          item.id === editingProduct.id
            ? { ...item, price_pi: parsedPrice, image_url: normalizedImage }
            : item
        )
      );

      setSuccessMsg(تم تحديث بيانات "${editingProduct.name_ar}" بنجاح.);
      closeEditModal();
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'حدث خطأ أثناء حفظ التعديلات.'
      );
    } finally {
      setSaving(false);
    }
  }

  if (authChecking) {
    return (
      <div dir="rtl" lang="ar" className="min-h-screen bg-stone-50 p-6 text-stone-800">
        <div className="mx-auto max-w-5xl rounded-2xl border border-stone-200 bg-white p-6 text-sm">
          جاري التحقق من صلاحيات المشرف...
        </div>
      </div>
    );
  }

  if (!isAuthorized) {
    return (
      <div dir="rtl" lang="ar" className="min-h-screen bg-stone-50 p-6 text-stone-900">
        <div className="mx-auto max-w-xl rounded-2xl border border-red-200 bg-white p-8 text-center shadow-sm">
          <h1 className="text-xl font-bold text-red-700">غير مصرح</h1>
          <p className="mt-2 text-sm text-stone-600">
            هذه الصفحة مخصصة للمشرفين فقط.
          </p>
          <Link
            href="/"
            className="mt-5 inline-block rounded-xl bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800"
          >
            العودة للرئيسية
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div dir="rtl" lang="ar" className="min-h-screen bg-stone-50 text-stone-900">
      <header className="border-b border-stone-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <h1 className="text-xl font-bold text-emerald-800">
            لوحة المشرف - تعديل المحاصيل
          </h1>
          <Link
            href="/"
            className="rounded-lg border border-stone-200 px-3 py-1.5 text-sm text-stone-700 hover:bg-stone-100"
          >
            الصفحة الرئيسية
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8">
        {errorMsg && (
          <div className="mb-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {errorMsg}
          </div>
        )}

        {successMsg && (
          <div className="mb-4 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
            {successMsg}
          </div>
        )}

        {loading ? (
          <div className="rounded-2xl border border-stone-200 bg-white p-6 text-sm text-stone-600">
            جاري تحميل المحاصيل...
          </div>
        ) : (
          <div className="overflow-x-auto rounded-2xl border border-stone-200 bg-white shadow-sm">
            <table className="w-full border-collapse text-right text-sm">
              <thead>
                <tr className="border-b border-stone-200 bg-stone-100 text-stone-700">
                  <th className="px-4 py-3 font-semibold">الاسم بالعربية</th>
                  <th className="px-4 py-3 font-semibold">السعر بـ Pi</th>
                  <th className="px-4 py-3 font-semibold">رابط الصورة (image_url)</th>
                  <th className="px-4 py-3 font-semibold">إجراء</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {products.map((product) => (
                  <tr key={product.id} className="hover:bg-stone-50">
                    <td className="px-4 py-3 font-medium text-stone-900">
                      {product.name_ar}
                    </td>
                    <td className="px-4 py-3 text-emerald-700 font-semibold">
                      {product.price_pi !== null && product.price_pi !== undefined
                        ? ${product.price_pi} Pi
                        : 'غير محدد'}
                    </td>
                    <td className="max-w-xs truncate px-4 py-3 text-stone-600" dir="ltr">
                      {product.image_url || '—'}
                    </td>
                    <td className="px-4 py-3">
                      <button
                        type="button"
                        onClick={() => openEditModal(product)}
                        className="rounded-lg bg-emerald-700 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-emerald-800"
                      >
                        تعديل
                      </button>
                    </td>
                  </tr>
                ))}

                {products.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-4 py-6 text-center text-stone-500">
                      لا توجد محاصيل في قاعدة البيانات.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}

        {editingProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
            <div className="w-full max-w-md rounded-2xl border border-stone-200 bg-white p-6 shadow-xl">
              <h2 className="text-lg font-bold text-stone-900">
                تعديل: {editingProduct.name_ar}
              </h2>

              <form onSubmit={handleSaveEdit} className="mt-4 space-y-4">
                <div>
                  <label
                    htmlFor="price_pi_input"
                    className="mb-1 block text-sm font-medium text-stone-700"
                  >
                    السعر بـ Pi (price_pi)
                  </label>
                  <input
                    id="price_pi_input"
                    type="number"
                    step="any"
                    value={pricePiInput}
                    onChange={(e) => setPricePiInput(e.target.value)}
                    placeholder="مثال: 120"
                    className="w-full rounded-xl border border-stone-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="image_url_input"
                    className="mb-1 block text-sm font-medium text-stone-700"
                  >
                    رابط الصورة (image_url)
                  </label>
                  <input
                    id="image_url_input"
                    type="text"
                    dir="ltr"
                    value={imageUrlInput}
                    onChange={(e) => setImageUrlInput(e.target.value)}
                    placeholder="https://example.com/image.jpg"
                    className="w-full rounded-xl border border-stone-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none"
                  />
                </div>

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={closeEditModal}
                    disabled={saving}
                    className="rounded-xl border border-stone-300 px-4 py-2 text-sm font-medium text-stone-700 hover:bg-stone-100"
                  >
                    إلغاء
                  </button>
                  <button
                    type="submit"
                    disabled={saving}
                    className="rounded-xl bg-emerald-700 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-800 disabled:opacity-60"
                  >
                    {saving ? 'جاري الحفظ...' : 'حفظ'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
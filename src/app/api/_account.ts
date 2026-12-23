export type Row = Record<string, unknown>;

// ما يراه المستخدم عن حسابه (بدون الملاحظات الإدارية). مرجع الفحص لا يظهر إلا إن وُثّقت الجودة فعلاً.
export function toClient(r: Row) {
  return {
    piUsername: r.pi_username, role: r.role, displayName: r.display_name, companyName: r.company_name ?? null,
    country: r.country, city: r.city ?? null, phone: r.phone, email: r.email ?? null, businessType: r.business_type ?? null,
    crops: (r.crops as string[]) ?? [], regions: r.regions ?? null, about: r.about ?? null,
    identityVerified: Boolean(r.identity_verified_at),
    qualityVerified: Boolean(r.quality_verified_at),
    qualityRef: r.quality_verified_at ? r.quality_ref ?? null : null,
    suspended: Boolean(r.suspended),
  };
}


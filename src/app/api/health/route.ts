import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({
    ok: true,
    supabaseUrlSet: Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL),
    supabaseAnonKeySet: Boolean(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY),
    serviceRoleSet: Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY),
    piSandbox: process.env.NEXT_PUBLIC_PI_SANDBOX ?? null,
    timestamp: new Date().toISOString(),
  });
}
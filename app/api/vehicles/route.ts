import { NextRequest, NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabaseAdmin";

function ok(req: NextRequest) {
  return req.headers.get("x-admin-password") === process.env.ADMIN_PASSWORD;
}

export async function GET() {
  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase.from("vehicles").select("*").neq("status", "deleted").order("created_at", { ascending: false });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data || []);
}

export async function POST(req: NextRequest) {
  if (!ok(req)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const b = await req.json();
  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase.from("vehicles").insert({
    title: b.title || "Sahibinden İlanı",
    brand: b.brand || "",
    model: b.model || "",
    body_type: b.body_type || "",
    year: b.year || null,
    km: b.km || null,
    price: b.price || null,
    fuel: b.fuel || "",
    gear: b.gear || "",
    color: b.color || "",
    expertise: b.expertise || "Belirtilmedi",
    sahibinden_url: b.sahibinden_url || process.env.NEXT_PUBLIC_SAHIBINDEN_URL,
    image_urls: Array.isArray(b.image_urls) ? b.image_urls : [],
    status: "active"
  }).select().single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}

export async function PATCH(req: NextRequest) {
  if (!ok(req)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const b = await req.json();
  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase.from("vehicles").update({ status: b.status }).eq("id", b.id).select().single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}

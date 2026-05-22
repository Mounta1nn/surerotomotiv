import { NextRequest, NextResponse } from "next/server";

function clean(t: string) { return String(t || "").replace(/\s+/g, " ").trim(); }
function num(t: string) { const m = t.match(/([0-9]{1,3}(?:\.[0-9]{3})+|[0-9]{5,})/); return m ? Number(m[1].replace(/\./g, "")) : null; }
function guess(url: string) { try { return decodeURIComponent(url.split("/").filter(Boolean).pop() || "").replace(/-\d+$/, "").replace(/-/g, " ").replace(/\b\w/g, c => c.toUpperCase()) || "Sahibinden İlanı"; } catch { return "Sahibinden İlanı"; } }

export async function POST(req: NextRequest) {
  const { url, pastedText } = await req.json();
  if (!url || !String(url).includes("sahibinden.com")) return NextResponse.json({ error: "Sahibinden linki gerekli." }, { status: 400 });
  if (!pastedText) return NextResponse.json({ title: guess(String(url)), sahibinden_url: url, note: "Linkten başlık oluşturuldu. Detay için ilan metni yapıştırın." });

  const text = clean(String(pastedText));
  const lines = String(pastedText).split(/\n+/).map(x => x.trim()).filter(Boolean);
  const title = lines.find(l => l.length > 10 && !/TL|Sahibinden|Favori|Telefon|İlan No/i.test(l)) || guess(String(url));
  return NextResponse.json({
    title,
    price: num(text.match(/([0-9\.]+)\s*TL/i)?.[0] || ""),
    year: Number(text.match(/\b(20[0-9]{2}|19[0-9]{2})\b/)?.[1]) || null,
    km: num(text.match(/([0-9\.]+)\s*km/i)?.[0] || ""),
    fuel: text.match(/\b(Benzin|Dizel|LPG & Benzin|LPG|Hibrit|Elektrik)\b/i)?.[1] || "",
    gear: text.match(/\b(Otomatik|Manuel|Yarı Otomatik|DSG|CVT|Tiptronic)\b/i)?.[1] || "",
    sahibinden_url: url,
    note: "Metinden dolduruldu."
  });
}

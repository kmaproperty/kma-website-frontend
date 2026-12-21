import { NextResponse } from "next/server";

const LEAD_ENDPOINT =
  process.env.GIFT_LEAD_ENDPOINT ||
  "https://script.google.com/macros/s/AKfycbyn-Q5hmZGiqrsqSilT_v388jaNe12XlJ_cAjf1OsjYN9mSxoTCV12ULr2nhZyk74c/exec";

const LEAD_SECRET = process.env.GIFT_LEAD_SECRET || "kma-gift-Q7x2Lm9Rt4Zp";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const name = String(body?.name ?? "").trim();
    const phone = String(body?.phone ?? "").replace(/\D/g, "");
    const budget = String(body?.budget ?? "");
    const purpose = String(body?.purpose ?? "");
    const project = String(body?.project ?? "");
    const gift = String(body?.gift ?? "");
    const source = String(body?.source ?? "santa-gift");
    const page = String(body?.page ?? "");

    if (name.length < 2) {
      return NextResponse.json({ ok: false, error: "Invalid name" }, { status: 400 });
    }
    if (!/^[6-9]\d{9}$/.test(phone)) {
      return NextResponse.json({ ok: false, error: "Invalid phone" }, { status: 400 });
    }

    const payload = {
      secret: LEAD_SECRET,
      name,
      phone,
      budget,
      purpose,
      project,
      gift,
      source,
      page,
    };

    const wpOrGasRes = await fetch(LEAD_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload),
      cache: "no-store",
    });

    const rawText = await wpOrGasRes.text();
    let parsed: { ok?: boolean; error?: string } | null = null;
    try {
      parsed = JSON.parse(rawText);
    } catch {
      parsed = null;
    }

    if (!wpOrGasRes.ok || parsed?.ok === false) {
      return NextResponse.json(
        { ok: false, error: parsed?.error || "Sheet script error" },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Gift lead API error:", err);
    return NextResponse.json({ ok: false, error: "Server error" }, { status: 500 });
  }
}

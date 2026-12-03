import { NextResponse } from "next/server";
import { focusSectors2027 } from "@/data/site-content";
import { masterclass } from "@/data/masterclass";

const AIRTABLE_API = "https://api.airtable.com/v0";
// Sign-ups for the free masterclass (/masterclass) have their own table.
const MASTERCLASS_TABLE = process.env.AIRTABLE_MASTERCLASS_TABLE || "Masterclass-Registrations";
const SECTOR_OPTIONS = [...focusSectors2027.map((s) => s.title), "Other"];

type MasterclassBody = {
  fullName?: string;
  email?: string;
  whatsapp?: string;
  country?: string;
  buyerType?: string;
  sector?: string;
  question?: string;
  source?: string;
  consent?: boolean;
  /** Honeypot: people never see it, bots fill it in. */
  website?: string;
};

const clip = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  const token = process.env.AIRTABLE_TOKEN;
  const baseId = process.env.AIRTABLE_BASE_ID;
  if (!token || !baseId) {
    return NextResponse.json(
      { error: "Registration is not fully configured yet. Please try again shortly." },
      { status: 503 }
    );
  }

  let data: MasterclassBody;
  try {
    data = (await req.json()) as MasterclassBody;
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Bots: pretend it worked, save nothing.
  if (data.website) return NextResponse.json({ ok: true });

  const fullName = clip(data.fullName, 120);
  const email = clip(data.email, 200);
  const whatsapp = clip(data.whatsapp, 40);
  if (!fullName || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !whatsapp || !data.consent) {
    return NextResponse.json(
      { error: "Name, email, WhatsApp number and consent are required." },
      { status: 400 }
    );
  }

  const buyerType = (masterclass.buyerTypes as readonly string[]).includes(data.buyerType ?? "")
    ? data.buyerType
    : undefined;
  const sector = SECTOR_OPTIONS.includes(data.sector ?? "") ? data.sector : undefined;

  const fields: Record<string, unknown> = {
    "Full Name": fullName,
    Email: email,
    WhatsApp: whatsapp,
    Country: clip(data.country, 80),
    Question: clip(data.question, 2000),
    Session: `${masterclass.start} (${masterclass.platform})`,
    Source: clip(data.source, 300),
    Consent: true,
    "Follow-up": "New",
    ...(buyerType ? { "Buyer Type": buyerType } : {}),
    ...(sector ? { Sector: sector } : {}),
  };

  try {
    const res = await fetch(`${AIRTABLE_API}/${baseId}/${encodeURIComponent(MASTERCLASS_TABLE)}`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({ fields, typecast: true }),
    });
    if (!res.ok) {
      console.error("Airtable masterclass error:", res.status, await res.text());
      return NextResponse.json(
        { error: "We couldn't save your registration. Please try again." },
        { status: 502 }
      );
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Masterclass submit failed:", err);
    return NextResponse.json(
      { error: "We couldn't save your registration. Please try again." },
      { status: 502 }
    );
  }
}

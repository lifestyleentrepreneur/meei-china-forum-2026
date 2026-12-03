import { NextResponse } from "next/server";
import { passes2027, chinaPass2027, focusSectors2027, delegateTypes2027 } from "@/data/site-content";
import type { Pass2027 } from "@/types";

const AIRTABLE_API = "https://api.airtable.com/v0";
// 2027 registrations (international and local delegates) have their own
// table, so the 2026 table is left as it was. Since 4 December 2026 the site
// shows no price and takes no payment: each record gets a Delegate Type tag and
// its own prefilled Stripe links ("Payment Links"), which the team pastes into
// the price email so every card payment matches its registration. The 2026 in-China form
// (/register/in-china, no payment) still writes to the 2026 table.
const REGISTRATIONS_2027_TABLE =
  process.env.AIRTABLE_REGISTRATIONS_2027_TABLE || "Registrations-AfricaChinaSummit-2027";
const SECTOR_OPTIONS = [...focusSectors2027.map((s) => s.title), "Other"];

/** Stripe links carrying the registrant's email and record id, one per line. */
function paymentLinks(passes: Pass2027[], email: string, recordId: string): string {
  return passes
    .map((p) => {
      const q = new URLSearchParams({ prefilled_email: email, client_reference_id: recordId });
      return `${p.name}, ${p.priceDisplay}: ${p.stripeUrl}?${q.toString()}`;
    })
    .join("\n");
}

type RegistrationBody = {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  country?: string;
  nationality?: string;
  company?: string;
  jobTitle?: string;
  industry?: string;
  preferredPass?: string;
  room?: string;
  delegateType?: string;
  sectors?: string[];
  roommate?: string;
  b2bInterest?: string;
  visaInfo?: string;
  dietary?: string;
  notes?: string;
  consent?: boolean;
  registrationType?: string;
};

export async function POST(req: Request) {
  const token = process.env.AIRTABLE_TOKEN;
  const baseId = process.env.AIRTABLE_BASE_ID;
  const registrationsTable = process.env.AIRTABLE_REGISTRATIONS_TABLE || "Registrations";

  if (!token || !baseId) {
    // Not configured yet — surface a clear, non-technical message.
    return NextResponse.json(
      { error: "Registration is not fully configured yet. Please try again shortly." },
      { status: 503 }
    );
  }

  let data: RegistrationBody;
  try {
    data = (await req.json()) as RegistrationBody;
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Minimal server-side validation (client validates too).
  if (!data.firstName?.trim() || !data.lastName?.trim() || !data.email?.trim() || !data.consent) {
    return NextResponse.json(
      { error: "First name, last name, email, and consent are required." },
      { status: 400 }
    );
  }

  const fullName = `${data.firstName.trim()} ${data.lastName.trim()}`;
  // Selected participants already in China: no visa, no payment.
  const inChina = data.registrationType === "in-china";
  // Next-edition waitlist (April 2027): its own table. The waitlist form skips
  // dietary and notes, and the table has no pass or payment columns.
  const waitlist = data.registrationType === "waitlist";
  // 2027 registration on /register: international or local delegate. The old
  // "china-pass" type (forms loaded before 4 December 2026) counts as local.
  const delegate2027 = !inChina && !waitlist;
  const delegateType = delegateTypes2027.find(
    (d) => d.id === (data.registrationType === "china-pass" ? "local" : data.delegateType)
  );
  const local = delegateType?.id === "local";

  const sectors = Array.isArray(data.sectors)
    ? data.sectors.filter((s) => SECTOR_OPTIONS.includes(s))
    : [];
  if (delegate2027 && (!delegateType || sectors.length === 0)) {
    return NextResponse.json(
      { error: "Please tell us where you travel from and choose at least one sector." },
      { status: 400 }
    );
  }

  const table = waitlist
    ? process.env.AIRTABLE_WAITLIST_TABLE || "Waitlist-AfricaChinaSummit-2027"
    : delegate2027
      ? REGISTRATIONS_2027_TABLE
      : registrationsTable;

  // Map form fields -> Airtable column names (must match the base exactly).
  const common: Record<string, unknown> = {
    "Full Name": fullName,
    "First Name": data.firstName.trim(),
    "Last Name": data.lastName.trim(),
    Email: data.email?.trim(),
    Phone: data.phone ?? "",
    "Country of Residence": data.country ?? "",
    Nationality: data.nationality ?? "",
    Company: data.company ?? "",
    "Job Title": data.jobTitle ?? "",
    "B2B Interest": data.b2bInterest ?? "",
    "Needs Visa Support": inChina || local ? "No (already in China)" : data.visaInfo ?? "",
    Consent: !!data.consent,
  };

  let fields: Record<string, unknown>;
  if (delegate2027 && delegateType) {
    fields = {
      ...common,
      "Delegate Type": delegateType.airtable,
      // Local delegates have one pass; international delegates choose their
      // room when they pay, so room and price stay empty until then.
      ...(local ? { "Room Type": chinaPass2027.airtableRoom, "Pass Price": chinaPass2027.price } : {}),
      Sectors: sectors,
      "Dietary Requirements": data.dietary ?? "",
      Notes: data.notes ?? "",
      "Payment Status": "Pending",
      "Follow-up": "New",
    };
  } else if (waitlist) {
    fields = { ...common, Industry: data.industry ?? "" };
  } else {
    fields = {
      ...common,
      Industry: data.industry ?? "",
      "Dietary Requirements": data.dietary ?? "",
      Notes: data.notes ?? "",
      "Preferred Pass": "In-China Delegate (No Payment)",
    };
  }

  try {
    const res = await fetch(
      `${AIRTABLE_API}/${baseId}/${encodeURIComponent(table)}`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        // typecast lets Airtable create select options and coerce types.
        body: JSON.stringify({ fields, typecast: true }),
      }
    );

    if (!res.ok) {
      const detail = await res.text();
      console.error("Airtable registration error:", res.status, detail);
      return NextResponse.json(
        { error: "We couldn't save your registration. Please try again." },
        { status: 502 }
      );
    }

    const record = (await res.json()) as { id: string };

    // The payment links need the record id, so they are added in a second call.
    // If it fails the registration is still saved; the team can build the links.
    if (delegate2027 && delegateType) {
      const links = paymentLinks(local ? [chinaPass2027] : passes2027, data.email.trim(), record.id);
      const patch = await fetch(
        `${AIRTABLE_API}/${baseId}/${encodeURIComponent(table)}/${record.id}`,
        {
          method: "PATCH",
          headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
          body: JSON.stringify({ fields: { "Payment Links": links } }),
        }
      ).catch(() => null);
      if (!patch?.ok) console.error("Airtable payment links error:", patch?.status, await patch?.text());
    }

    return NextResponse.json({ ok: true, id: record.id });
  } catch (err) {
    console.error("Registration submit failed:", err);
    return NextResponse.json(
      { error: "We couldn't save your registration. Please try again." },
      { status: 502 }
    );
  }
}

import { NextResponse } from "next/server";

/**
 * Demo request endpoint (stub).
 * TODO: forward to the approved CRM (e.g. HubSpot or Salesforce) using server-side credentials.
 */
export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (!body || !body.email || !body.name || !body.company || !body.consent) {
    return NextResponse.json({ ok: false, error: "Missing required fields" }, { status: 400 });
  }
  // await crm.createLead({ ...body, source: "website-v2-homepage" });
  return NextResponse.json({ ok: true });
}

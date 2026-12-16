import { NextResponse, after } from "next/server";

// Litchoo workflow webhook. ENQUIRY_WEBHOOK_URL overrides it.
const DEFAULT_WEBHOOK =
  "https://www.litchoo.com/workflow/sendwebhookdata/eyJ3b3JrZmxvd0lkIjoiY214bXk2aTE1MDAwMWp3MDgwOGIxdW96cSIsIm5vZGVJZCI6InUxYTI2d2JoazVuYnJ1ZWZzeXcycXA5eiIsImV4cCI6NDEwMjQ0NDgwMDAwMH0.-wII3-XuM_Sq_458D7WfPgGpO9G8N_WNhMdOcwhO4XQ";

const clip = (v, n = 300) => String(v || "").trim().slice(0, n);
const ATTR_FIELDS = [
  "gclid", "gbraid", "wbraid",
  "utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content",
  "landing_page", "referrer",
];

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const name = String(body.name || "").trim();
  const phone = String(body.phone || "").replace(/[\s-]/g, "");
  const email = String(body.email || "").trim();
  const interest = String(body.interest || "").trim();

  if (name.length < 2 || !/^(\+?91)?[6-9]\d{9}$/.test(phone)) {
    return NextResponse.json({ error: "Name or phone is not valid" }, { status: 422 });
  }

  const attr = body.attribution && typeof body.attribution === "object" ? body.attribution : {};
  const tracking = Object.fromEntries(ATTR_FIELDS.map((k) => [k, clip(attr[k], 1000)]));

  const lead = {
    leadId: clip(body.leadId, 64) || crypto.randomUUID(),
    name: clip(name, 120),
    phone,
    email: clip(email, 200),
    interest: clip(interest, 100),
    page: clip(body.page, 1000),
    source: tracking.gclid || tracking.gbraid || tracking.wbraid ? "Google Ads" : tracking.utm_source || "Direct / Organic",
    ...tracking,
    userAgent: clip(request.headers.get("user-agent"), 400),
    receivedAt: new Date().toISOString(),
  };

  const webhook = process.env.ENQUIRY_WEBHOOK_URL || DEFAULT_WEBHOOK;

  // Answer the visitor at once; the lead goes to the webhook right after the response.
  after(() => sendLead(webhook, lead));

  return NextResponse.json({ ok: true, leadId: lead.leadId });
}

async function sendLead(webhook, lead) {
  // Up to 3 tries, so a short Litchoo hiccup does not lose the lead.
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(lead),
        signal: AbortSignal.timeout(10000),
      });
      if (res.ok) return;
      throw new Error(`Webhook ${res.status}`);
    } catch (err) {
      console.error(`Enquiry webhook failed (try ${attempt}/3):`, err);
      if (attempt < 3) await new Promise((r) => setTimeout(r, 1000 * attempt));
    }
  }
  // Every try failed: keep the lead in the server log so it can be recovered.
  console.error("LEAD NOT DELIVERED:", JSON.stringify(lead));
}

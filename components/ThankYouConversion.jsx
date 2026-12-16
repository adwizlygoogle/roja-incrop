"use client";

import { useEffect, useState } from "react";
import { gtag, LEAD_KEY } from "@/lib/tracking";

const ADS_ID = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID; // AW-123456789
const LABEL = process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL; // AbC-D_efG-h12_34-567
const FIRED_KEY = "roja_conversion_fired";

function toE164(phone) {
  const d = String(phone || "").replace(/\D/g, "");
  if (d.length === 10) return `+91${d}`;
  if (d.length === 12 && d.startsWith("91")) return `+${d}`;
  return "";
}

/**
 * Fires the Google Ads "Lead" conversion once per real form submission.
 * Visiting /thank-you directly, or reloading it, does not count again.
 */
export default function ThankYouConversion() {
  const [firstName, setFirstName] = useState("");

  useEffect(() => {
    let lead = null;
    try {
      lead = JSON.parse(sessionStorage.getItem(LEAD_KEY) || "null");
    } catch {}
    if (!lead) return;
    setFirstName(String(lead.name || "").split(" ")[0]);

    let fired = [];
    try {
      fired = JSON.parse(localStorage.getItem(FIRED_KEY) || "[]");
    } catch {}
    if (fired.includes(lead.id)) return;

    if (ADS_ID && LABEL) {
      // Enhanced conversions: Google hashes these before sending.
      const userData = {};
      const phone = toE164(lead.phone);
      if (phone) userData.phone_number = phone;
      if (lead.email) userData.email = lead.email.trim().toLowerCase();
      if (Object.keys(userData).length) gtag("set", "user_data", userData);

      gtag("event", "conversion", {
        send_to: `${ADS_ID}/${LABEL}`,
        value: 1.0,
        currency: "INR",
        transaction_id: lead.id, // Google de-duplicates on this
      });
    } else if (process.env.NODE_ENV !== "production") {
      console.warn("Google Ads conversion not sent: set NEXT_PUBLIC_GOOGLE_ADS_ID and NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL.");
    }

    // dataLayer event for GTM / GA4 if added later.
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: "generate_lead", lead_id: lead.id });

    try {
      localStorage.setItem(FIRED_KEY, JSON.stringify([...fired, lead.id].slice(-20)));
    } catch {}
  }, []);

  return (
    <h1 className="thanks__title">
      Thank you{firstName ? `, ${firstName}` : ""}!
    </h1>
  );
}

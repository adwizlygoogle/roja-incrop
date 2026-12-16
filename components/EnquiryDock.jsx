"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { getAttribution, LEAD_KEY } from "@/lib/tracking";

const INTERESTS = ["3 BHK villa", "4 BHK villa", "5 BHK villa", "Plot", "Not sure yet"];

/**
 * One fixed element with two forms:
 *  - in the hero: a full enquiry card on the right
 *  - after scrolling: it shrinks into a round-cornered button; clicking it opens the card again
 * On phones the card is always a bottom sheet opened from the button.
 */
export default function EnquiryDock({ inHero }) {
  const [isDesktop, setIsDesktop] = useState(true);
  const [popup, setPopup] = useState(false); // opened by the button
  const [status, setStatus] = useState("idle"); // idle | sending | done | error
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const panelRef = useRef(null);
  const fabRef = useRef(null);
  const router = useRouter();

  // Load the thank-you page ahead of time so the redirect is instant.
  useEffect(() => {
    router.prefetch("/thank-you");
  }, [router]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 960px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Lets any button on the page open the form: window.dispatchEvent(new Event("open-enquiry"))
  useEffect(() => {
    const open = () => setPopup(true);
    window.addEventListener("open-enquiry", open);
    return () => window.removeEventListener("open-enquiry", open);
  }, []);

  // Going back to the hero puts the card back in place.
  useEffect(() => {
    if (inHero && isDesktop) setPopup(false);
  }, [inHero, isDesktop]);

  const expanded = (inHero && isDesktop) || popup;
  const asPopup = popup && !(inHero && isDesktop);

  // Escape closes the popup; focus returns to the button.
  useEffect(() => {
    if (!asPopup) return;
    const onKey = (e) => {
      if (e.key === "Escape") {
        setPopup(false);
        fabRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    panelRef.current?.querySelector("input")?.focus({ preventScroll: true });
    return () => window.removeEventListener("keydown", onKey);
  }, [asPopup]);

  function validate(data) {
    const e = {};
    if (data.name.trim().length < 2) e.name = "Enter your full name.";
    if (!/^(\+?91)?[6-9]\d{9}$/.test(data.phone.replace(/[\s-]/g, "")))
      e.phone = "Enter a 10-digit mobile number.";
    if (data.email && !/^\S+@\S+\.\S+$/.test(data.email)) e.email = "Check the email address.";
    return e;
  }

  async function onSubmit(ev) {
    ev.preventDefault();
    const form = new FormData(ev.currentTarget);
    const data = {
      name: String(form.get("name") || ""),
      phone: String(form.get("phone") || ""),
      email: String(form.get("email") || ""),
      interest: String(form.get("interest") || ""),
      page: window.location.href,
      leadId: crypto.randomUUID?.() || String(Date.now()),
      attribution: getAttribution(),
    };
    const e = validate(data);
    setErrors(e);
    if (Object.keys(e).length) return;

    setStatus("sending");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "Request failed");
      // Hand the lead to the thank-you page, which fires the Google Ads conversion once.
      try {
        sessionStorage.setItem(
          LEAD_KEY,
          JSON.stringify({ id: json.leadId || data.leadId, name: data.name.trim(), phone: data.phone, email: data.email })
        );
      } catch {}
      setStatus("done");
      setMessage(`Thank you, ${data.name.split(" ")[0]}. We will call you shortly.`);
      router.push("/thank-you");
    } catch {
      setStatus("error");
      setMessage("The enquiry did not go through. Check your connection and try again.");
    }
  }

  return (
    <>
      {asPopup && !isDesktop && (
        <div className="dock__backdrop" onClick={() => setPopup(false)} aria-hidden="true" />
      )}

      <aside
        className={[
          "dock",
          expanded ? "dock--open" : "dock--closed",
          asPopup ? "dock--popup" : "dock--inline",
        ].join(" ")}
      >
        <button
          ref={fabRef}
          type="button"
          className="dock__fab"
          onClick={() => setPopup(true)}
          aria-expanded={expanded}
          aria-controls="enquiry-panel"
          tabIndex={expanded ? -1 : 0}
        >
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" fill="currentColor" />
          </svg>
          Enquire now
        </button>

        <div
          id="enquiry-panel"
          ref={panelRef}
          className="dock__panel"
          role="dialog"
          aria-label="Enquiry form"
          aria-hidden={!expanded}
          inert={!expanded}
        >
          {asPopup && (
            <button
              type="button"
              className="dock__close"
              onClick={() => {
                setPopup(false);
                fabRef.current?.focus();
              }}
              aria-label="Close enquiry form"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          )}

          {status === "done" ? (
            <div className="dock__done" role="status">
              <h2>Enquiry received</h2>
              <p>{message}</p>
              <button type="button" className="btn btn--ghost" onClick={() => { setStatus("idle"); setMessage(""); }}>
                Send another enquiry
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate>
              <h2>Book a site visit</h2>
              <p className="dock__sub">Leave your details. Our team calls you back.</p>

              <label className="field">
                <span>Full name</span>
                <input name="name" autoComplete="name" aria-invalid={!!errors.name} aria-describedby="err-name" />
                <em id="err-name" role="alert">{errors.name}</em>
              </label>

              <label className="field">
                <span>Mobile number</span>
                <input name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="98765 43210" aria-invalid={!!errors.phone} aria-describedby="err-phone" />
                <em id="err-phone" role="alert">{errors.phone}</em>
              </label>

         

              <label className="field">
                <span>I am looking for</span>
                <select name="interest" defaultValue={INTERESTS[0]}>
                  {INTERESTS.map((i) => (
                    <option key={i}>{i}</option>
                  ))}
                </select>
              </label>

              {status === "error" && <p className="dock__error" role="alert">{message}</p>}

              <button type="submit" className="btn btn--solid" disabled={status === "sending"}>
                {status === "sending" ? "Sending…" : "Request a call back"}
              </button>
            </form>
          )}
        </div>
      </aside>
    </>
  );
}

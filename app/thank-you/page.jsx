import ThankYouConversion from "@/components/ThankYouConversion";

export const metadata = {
  title: "Thank you | Roja Incorp Realty",
  description: "Your enquiry has been received. Our team will call you shortly.",
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return (
    <>
      <header className="site-header">
        <a href="/" className="site-header__logo" aria-label="Roja Incorp Realty, home">
          <img src="/logo/roja-ncorp-realty.webp" alt="Roja Incorp Realty" width="423" height="98" />
        </a>
        <div className="site-header__actions">
          <a className="site-header__phone" href="tel:+919036928171">+91 90369 28171</a>
        </div>
      </header>

      <main className="thanks">
        <div className="thanks__card">
          <div className="thanks__icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="36" height="36">
              <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>

          <ThankYouConversion />

          <p className="thanks__lead">
            Your enquiry has been received. Our team will call you shortly to plan your site visit.
          </p>

          <ul className="thanks__steps">
            <li><strong>1.</strong> A relationship manager calls you, usually within a few working hours.</li>
            <li><strong>2.</strong> We share prices, floor plans and current offers.</li>
            <li><strong>3.</strong> We fix a site visit at a time that suits you.</li>
          </ul>

          <div className="thanks__actions">
            <a className="btn btn--solid" href="tel:+919036928171">Call us now</a>
            <a className="btn btn--ghost" href="https://wa.me/919036928171" target="_blank" rel="noopener noreferrer">
              Chat on WhatsApp
            </a>
          </div>

          <a className="thanks__back" href="/">← Back to the project</a>
        </div>
      </main>
    </>
  );
}

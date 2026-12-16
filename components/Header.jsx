export default function Header() {
  return (
    <header className="site-header">

      {/* Existing logo */}
      <a href="#top" className="site-header__logo"
        aria-label="Roja Incorp Realty, home">
        <img
          src="/logo/roja-ncorp-realty.webp"
          alt="Roja Incorp Realty"
          width="423"
          height="98"
        />
      </a>

      <div className="site-header__actions">

        {/* Phone number */}
        <a className="site-header__phone" href="tel:+919036928171">
          +91 90369 28171
        </a>

        <a
          className="site-header__whatsapp"
          href="https://wa.me/919036928171"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.372-.025-.521-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479s1.065 2.876 1.213 3.074c.149.199 2.095 3.2 5.076 4.487.709.306 1.262.489 1.694.626.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 0C5.373 0 0 5.373 0 12c0 2.115.549 4.102 1.512 5.828L0 24l6.335-1.481A11.95 11.95 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.78 9.78 0 01-4.994-1.368l-.359-.213-3.718.869.89-3.62-.235-.372A9.818 9.818 0 1112 21.818z" />
          </svg>
        </a>

      </div>

    </header>
  );
}

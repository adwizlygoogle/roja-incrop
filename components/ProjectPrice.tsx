"use client";

import EnquiryButton from "./EnquiryButton";

// Only the first card shows a real price.
// The other cards use a dummy price, so the real figures are never in the page code.
const PRICES = [
    { type: "3 BHK Villa", price: "1.91 Cr", open: true },
    { type: "4 BHK Villa", price: "2.45 Cr", note: "Price on request" },
    { type: "5 BHK Villa", price: "2.85 Cr", note: "Price on request" },
    { type: "Corner Villa", price: "3.20 Cr", note: "Price on request" },
];

export default function ProjectPrice() {
    const openEnquiry = () => window.dispatchEvent(new Event("open-enquiry"));

    return (
        <section id="price" className="price" aria-labelledby="price-title">
            <div className="price__inner">
                <h2 id="price-title">Project Price</h2>
                <p className="price__lead">
                    Share your details to unlock the price of every villa type.
                </p>

                <div className="price__grid">
                    {PRICES.map((item) =>
                        item.open ? (
                            <article key={item.type} className="pcard pcard--open">
                                <h3>{item.type}</h3>
                                <p className="pcard__from">Starting price @</p>
                                <p className="pcard__price pcard__price--big">
                                    <span>&#8377;</span> {item.price}*
                                </p>
                                <EnquiryButton variant="light">Get the Details</EnquiryButton>
                            </article>
                        ) : (
                            <button
                                key={item.type}
                                type="button"
                                className="pcard pcard--locked"
                                onClick={openEnquiry}
                                aria-label={`${item.type}: price on request. Open enquiry form`}
                            >
                                <h3>{item.type}</h3>
                                <p className="pcard__price" aria-hidden="true">
                                    <span>&#8377;</span> {item.price}*
                                </p>
                                <p className="pcard__note">{item.note}</p>

                                <span className="pcard__unlock">
                                    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                                        <path
                                            d="M17 9h-1V7a4 4 0 0 0-8 0v2H7a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2zm-7-2a2 2 0 0 1 4 0v2h-4V7z"
                                            fill="currentColor"
                                        />
                                    </svg>
                                    Unlock price
                                </span>
                            </button>
                        )
                    )}
                </div>

                <p className="price__fine">*Prices are indicative and subject to change.</p>
            </div>
        </section>
    );
}
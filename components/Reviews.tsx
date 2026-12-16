import EnquiryButton from "./EnquiryButton";

// Short excerpts from real 5-star Google reviews of Farmville Mallorca by Roja Incorp
// (Google Maps listing). Lightly trimmed for length; keep them true to the original wording.
const REVIEWS = [
    {
        quote: "The villas are beautifully designed with private pools and lush gardens. A perfect blend of luxury and nature.",
        name: "Khaleel Ul Rahman Khan",
        detail: "Google review · Farmville Mallorca",
        rating: 5,
    },
    {
        quote: "They asked clients from Dubai, Oman and Kenya what we expect in a villa. Construction quality and prices are genuine.",
        name: "Sanju Yagnam",
        detail: "Google review · Farmville Mallorca",
        rating: 5,
    },
    {
        quote: "The sales team is really good and explained the project very well. Mallorca Villas is truly a gem!",
        name: "Mehar Kumar",
        detail: "Google review · Farmville Mallorca",
        rating: 5,
    },
];

function Stars({ count }) {
    return (
        <div className="review__stars" role="img" aria-label={`${count} out of 5 stars`}>
            {Array.from({ length: 5 }).map((_, i) => (
                <svg key={i} viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                    <path
                        d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"
                        fill={i < count ? "currentColor" : "none"}
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinejoin="round"
                    />
                </svg>
            ))}
        </div>
    );
}

export default function Reviews() {
    return (
        <section id="reviews" className="reviews" aria-labelledby="reviews-title">
            <div className="reviews__inner">
                <h2 id="reviews-title">What Our Customers Say</h2>
                <p className="reviews__lead">
                    Rated 5.0 on Google by Farmville Mallorca buyers and visitors.
                </p>

                <div className="reviews__grid">
                    {REVIEWS.map((r, i) => (
                        <figure key={i} className="review">
                            {r.rating ? <Stars count={r.rating} /> : null}
                            <blockquote>{r.quote}</blockquote>
                            <figcaption>
                                <strong>{r.name}</strong>
                                <span>{r.detail}</span>
                            </figcaption>
                        </figure>
                    ))}
                </div>

                <EnquiryButton>Get the Details</EnquiryButton>
            </div>
        </section>
    );
}
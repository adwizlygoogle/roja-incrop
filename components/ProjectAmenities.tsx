import EnquiryButton from "./EnquiryButton";

const AMENITIES = [
    "Individual plots starting from 3,600 sq.ft with boundary walls for complete privacy.",
    "Villas with at least 80% open space.",
    "Private swimming pool and landscape garden for each villa.",
    "Designed with nature’s palette and modern sensibility.",
    "Peaceful nights with the melodies of nature, and rejuvenating mornings full of promise.",
];

export default function ProjectAmenities() {
    return (
        <section id="amenities" className="amenities" aria-labelledby="amenities-title">
            <div className="amenities__inner">
                <div className="amenities__copy">
                    <h2 id="amenities-title">Project Amenities</h2>
                    <ul className="amenities__list">
                        {AMENITIES.map((item) => (
                            <li key={item}>{item}</li>
                        ))}
                    </ul>

                    <EnquiryButton />
                </div>

                <div className="amenities__media">
                    <img
                        src="/images/project-amenities.webp"
                        alt="Villa bedroom with an upholstered bed, wooden wall panels and a glass wardrobe"
                        width="1500"
                        height="844"
                        loading="lazy"
                    />
                </div>
            </div>
        </section>
    );
}
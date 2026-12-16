"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import EnquiryButton from "./EnquiryButton";

const ITEMS = [
    { type: "video", src: "/video/hero.mp4", poster: "/video/hero-poster.jpg", cat: "walkthrough", caption: "Project walkthrough" },
    { type: "image", src: "/images/gallery/villa-garden-pool.webp", cat: "exterior", caption: " Villa with carport and balcony" },
    { type: "image", src: "/images/gallery/villa-carport.webp", cat: "exterior", caption: "Villa with private garden and swimming pool" },
    { type: "image", src: "/images/gallery/clubhouse.webp", cat: "exterior", caption: "Villa with carport and balcony" },
    { type: "image", src: "/images/gallery/villa-pool-front.webp", cat: "amenities", caption: "The Club" },

];

const TABS = [
    { id: "all", label: "All" },
    { id: "exterior", label: "Exterior" },
    { id: "amenities", label: "Amenities" },
];

export default function ProjectGallery() {
    const [tab, setTab] = useState("all");
    const [active, setActive] = useState(null);
    const touchX = useRef(null);
    const lastTile = useRef(null);

    const list = useMemo(
        () => (tab === "all" ? ITEMS : ITEMS.filter((i) => i.cat === tab)),
        [tab]
    );
    const isOpen = active !== null;
    const current = isOpen ? list[active] : null;

    const close = useCallback(() => {
        setActive(null);
        lastTile.current?.focus();
    }, []);

    const go = useCallback(
        (d) => setActive((i) => (i === null ? i : (i + d + list.length) % list.length)),
        [list.length]
    );

    useEffect(() => {
        if (!isOpen) return;
        const onKey = (e) => {
            if (e.key === "Escape") close();
            if (e.key === "ArrowRight") go(1);
            if (e.key === "ArrowLeft") go(-1);
        };
        window.addEventListener("keydown", onKey);
        document.body.style.overflow = "hidden";
        return () => {
            window.removeEventListener("keydown", onKey);
            document.body.style.overflow = "";
        };
    }, [isOpen, close, go]);

    const onTouchEnd = (e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        touchX.current = null;
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
    };

    return (
        <section id="gallery" className="gallery" aria-labelledby="gallery-title">
            <div className="gallery__inner">
                <h2 id="gallery-title">Project Gallery</h2>

                <div className="gallery__tabs">
                    {TABS.map((t) => (
                        <button
                            key={t.id}
                            type="button"
                            className={`gtab${tab === t.id ? " gtab--on" : ""}`}
                            aria-pressed={tab === t.id}
                            onClick={() => setTab(t.id)}
                        >
                            {t.label}
                        </button>
                    ))}
                </div>

                <div className="gallery__grid">
                    {list.map((item, i) => (
                        <button
                            key={item.src}
                            type="button"
                            className="gtile"
                            onClick={(e) => {
                                lastTile.current = e.currentTarget;
                                setActive(i);
                            }}
                            aria-label={`${item.type === "video" ? "Play" : "View"}: ${item.caption}`}
                        >
                            <img
                                src={item.type === "video" ? item.poster : item.src}
                                alt={item.caption}
                                loading="lazy"
                            />
                            {item.type === "video" && (
                                <span className="gtile__play" aria-hidden="true">
                                    <svg viewBox="0 0 24 24" width="26" height="26">
                                        <path d="M8 5v14l11-7z" fill="currentColor" />
                                    </svg>
                                </span>
                            )}
                            <span className="gtile__cap">{item.caption}</span>
                        </button>
                    ))}
                </div>

                <p className="gallery__fine">
                    Images are artist&rsquo;s impressions and are for illustration only.
                </p>

                <EnquiryButton>Get the Details</EnquiryButton>
            </div>

            {isOpen && current && (
                <div
                    className="lightbox"
                    role="dialog"
                    aria-modal="true"
                    aria-label="Gallery viewer"
                    onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
                    onTouchEnd={onTouchEnd}
                >
                    <div className="lightbox__top">
                        <span>
                            {active + 1} / {list.length}
                        </span>
                        <button type="button" className="lightbox__close" onClick={close} autoFocus>
                            Close
                        </button>
                    </div>

                    <div className="lightbox__stage" onClick={close}>
                        {current.type === "video" ? (
                            <video
                                key={current.src}
                                src={current.src}
                                poster={current.poster}
                                controls
                                autoPlay
                                muted
                                loop
                                playsInline
                                onClick={(e) => e.stopPropagation()}
                            />
                        ) : (
                            <img
                                key={current.src}
                                src={current.src}
                                alt={current.caption}
                                onClick={(e) => e.stopPropagation()}
                            />
                        )}
                    </div>

                    <p className="lightbox__caption">{current.caption}</p>

                    {list.length > 1 && (
                        <>
                            <button type="button" className="lightbox__nav lightbox__nav--prev" onClick={() => go(-1)} aria-label="Previous">
                                <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
                                    <path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </button>
                            <button type="button" className="lightbox__nav lightbox__nav--next" onClick={() => go(1)} aria-label="Next">
                                <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
                                    <path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </button>
                        </>
                    )}
                </div>
            )}
        </section>
    );
}
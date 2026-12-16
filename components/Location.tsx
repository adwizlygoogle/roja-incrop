"use client";

import { useEffect, useRef, useState } from "react";
import EnquiryButton from "./EnquiryButton";

const MIN_ZOOM = 1;
const MAX_ZOOM = 3;

// Taken from your map. Add distances here once you have them, e.g. "Hosur (15 min)".
const LANDMARKS = [
    "NH 844",
    "STRR and National Highway junction",
    "Hosur, via NH 44",
    "Attibele, via NH 44",

    "Anekal – Kanakapura, via STRR",

    "TATA-Apple Assembly Unit",
];

export default function Location() {
    const [open, setOpen] = useState(false);
    const [zoom, setZoom] = useState(1.5);
    const triggerRef = useRef(null);
    const closeRef = useRef(null);

    const close = () => {
        setOpen(false);
        triggerRef.current?.focus();
    };

    useEffect(() => {
        if (!open) return;
        const onKey = (e) => e.key === "Escape" && close();
        window.addEventListener("keydown", onKey);
        document.body.style.overflow = "hidden";
        closeRef.current?.focus();
        return () => {
            window.removeEventListener("keydown", onKey);
            document.body.style.overflow = "";
        };
    }, [open]);

    const step = (d) =>
        setZoom((z) => Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, +(z + d).toFixed(2))));

    return (
        <section id="location" className="location" aria-labelledby="location-title">
            <div className="location__inner">
                <div className="location__map">
                    <button
                        ref={triggerRef}
                        type="button"
                        className="plans__frame"
                        onClick={() => setOpen(true)}
                        aria-label="Open the location map in a zoomable viewer"
                    >
                        <img
                            src="/images/location-map.webp"
                            alt="Location map showing STRR, NH 44, NH 844, Hosur, Attibele and the project site"
                            width="1280"
                            height="905"
                            loading="lazy"
                        />
                        <span className="plans__zoomtag">
                            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                                <path
                                    d="M15.5 14h-.8l-.3-.3A6.5 6.5 0 1 0 14 15.5l.3.3v.8l5 5 1.5-1.5-5-5zm-6 0a4.5 4.5 0 1 1 0-9 4.5 4.5 0 0 1 0 9zM10 7H9v2H7v1h2v2h1v-2h2V9h-2V7z"
                                    fill="currentColor"
                                />
                            </svg>
                            Zoom
                        </span>
                    </button>
                    <p className="location__note">Map not to scale.</p>
                </div>

                <div className="location__copy">
                    <h2 id="location-title">Location</h2>
                    <p className="location__lead">
                        Close to the STRR and National Highway junction, with quick links to
                        Hosur, Attibele and Anekal.
                    </p>

                    <ul className="location__list">
                        {LANDMARKS.map((item) => (
                            <li key={item}>{item}</li>
                        ))}
                    </ul>

                    <EnquiryButton>Get the Details</EnquiryButton>
                </div>
            </div>

            {open && (
                <div className="viewer" role="dialog" aria-modal="true" aria-label="Location map viewer">
                    <div className="viewer__bar">
                        <div className="viewer__zoom">
                            <button type="button" onClick={() => step(-0.5)} disabled={zoom <= MIN_ZOOM} aria-label="Zoom out">
                                &minus;
                            </button>
                            <span aria-live="polite">{Math.round(zoom * 100)}%</span>
                            <button type="button" onClick={() => step(0.5)} disabled={zoom >= MAX_ZOOM} aria-label="Zoom in">
                                +
                            </button>
                        </div>
                        <button ref={closeRef} type="button" className="viewer__close" onClick={close}>
                            Close
                        </button>
                    </div>

                    <div className="viewer__scroll">
                        <img
                            src="/images/location-map.webp"
                            alt="Location map, enlarged"
                            style={{ width: `${zoom * 100}%` }}
                        />
                    </div>
                </div>
            )}
        </section>
    );
}
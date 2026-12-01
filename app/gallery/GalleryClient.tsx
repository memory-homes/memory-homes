"use client";

import { useState } from "react";

const ITEMS = [
  { id: 1, category: "Wood Framing", caption: "Exposed Wood Framing", src: "/images/01-exposed-wood-framing.png", alt: "Exposed wood framing interior" },
  { id: 2, category: "Wood Framing", caption: "Townhouse Framing — Street View", src: "/images/02-townhouse-framing-street-view.png", alt: "Townhouse wood framing street view" },
  { id: 3, category: "Wood Framing", caption: "Townhouse Framing — Front", src: "/images/03-townhouse-framing-front-view.png", alt: "Townhouse framing front view" },
  { id: 4, category: "Wood Framing", caption: "Townhouse Roof Framing", src: "/images/04-townhouse-roof-framing.png", alt: "Townhouse roof framing structure" },
  { id: 5, category: "Custom Homes", caption: "Custom Home — Front Exterior", src: "/images/01-front-exterior.png", alt: "Custom home front exterior" },
  { id: 6, category: "Custom Homes", caption: "Custom Home — Winter Exterior", src: "/images/02-winter-exterior.png", alt: "Custom home in winter" },
  { id: 7, category: "Custom Homes", caption: "Custom Home — Rear Porch", src: "/images/03-rear-porch.png", alt: "Custom home rear porch" },
  { id: 8, category: "Foundations", caption: "Waterproofed Foundation", src: "/images/01-waterproofed-foundation.jpg", alt: "Waterproofed concrete foundation" },
  { id: 9, category: "Foundations", caption: "Concrete Foundation", src: "/images/02-concrete-foundation.jpg", alt: "Poured concrete foundation" },
  { id: 10, category: "Foundations", caption: "Foundation Panorama", src: "/images/03-foundation-panorama.jpg", alt: "Foundation construction panorama" },
];

const TABS = ["All", "Wood Framing", "Custom Homes", "Foundations"];

export default function GalleryClient() {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? ITEMS : ITEMS.filter((i) => i.category === active);

  return (
    <section style={{ borderTop: "1px solid #D9D8D2" }}>
      <div
        className="wrap"
        style={{ paddingTop: "40px", paddingBottom: "clamp(64px,9vw,112px)" }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "32px" }}>
          <h2
            className="display"
            style={{ margin: 0, fontSize: "clamp(32px,3.6vw,44px)", lineHeight: 1.05 }}
          >
            Our projects
          </h2>
          <p style={{ margin: 0, maxWidth: "620px", color: "#4F5458" }}>
            Explore our work and see the craftsmanship behind every project, from initial
            construction to completed structures.
          </p>
        </div>

        <div
          role="group"
          aria-label="Filter projects"
          style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginBottom: "40px" }}
        >
          {TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              className={`tab${active === tab ? " tab-on" : ""}`}
              aria-pressed={active === tab}
              onClick={() => setActive(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill,minmax(min(320px,100%),1fr))",
            gap: "40px 32px",
          }}
        >
          {filtered.map((item) => (
            <figure key={item.id} style={{ margin: 0, display: "flex", flexDirection: "column", gap: "14px" }}>
              <img
                src={item.src}
                alt={item.alt}
                style={{ display: "block", width: "100%", aspectRatio: "4/3", objectFit: "cover" }}
              />
              <figcaption style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <span className="mono" style={{ color: "#9A5515" }}>
                  {item.category}
                </span>
                <span className="display" style={{ fontSize: "26px", lineHeight: 1.1 }}>
                  {item.caption}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

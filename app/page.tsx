import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        {/* HERO */}
        <section
          className="wrap"
          style={{
            paddingTop: "clamp(48px,8vw,104px)",
            paddingBottom: "clamp(48px,7vw,88px)",
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(min(440px,100%),1fr))",
              gap: "clamp(40px,6vw,72px)",
              alignItems: "center",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
              <p className="eyebrow">Expert residential framing &amp; construction</p>
              <h1
                className="display"
                style={{
                  margin: 0,
                  fontSize: "clamp(54px,7.6vw,108px)",
                  lineHeight: 0.96,
                  letterSpacing: "-0.015em",
                }}
              >
                Building Dreams. Creating Memories.
              </h1>
              <p
                style={{
                  margin: 0,
                  maxWidth: "540px",
                  fontSize: "19px",
                  color: "#4F5458",
                }}
              >
                At Memory Homes, we specialize in high-quality wood framing, bringing precision,
                craftsmanship, and reliability to every project. From structural framing to custom
                home construction, foundations, and excavation, we&apos;re committed to building
                with quality from the ground up.
              </p>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  gap: "16px 28px",
                  paddingTop: "8px",
                }}
              >
                <Link className="btn btn-primary" href="/contact">
                  Request a Quote
                </Link>
                <Link
                  className="link-arrow"
                  href="/gallery"
                  style={{
                    fontWeight: 600,
                    borderBottom: "1.5px solid #15181A",
                    padding: "4px 0",
                  }}
                >
                  View our work
                </Link>
              </div>
            </div>
            <div style={{ display: "flex", justifyContent: "center" }}>
              <svg
                viewBox="0 0 560 520"
                role="img"
                aria-label="Line drawing of a framed wall with a window opening"
                style={{ width: "100%", maxWidth: "560px", height: "auto" }}
                fill="none"
                stroke="#15181A"
                strokeWidth="1.5"
              >
                <rect x="20" y="40" width="520" height="14" fill="#F4F3EF" />
                <rect x="20" y="54" width="520" height="14" fill="#F4F3EF" />
                <rect x="20" y="468" width="520" height="14" fill="#F4F3EF" />
                <rect x="30" y="68" width="14" height="400" fill="#F4F3EF" />
                <rect x="100" y="68" width="14" height="400" fill="#F4F3EF" />
                <rect x="170" y="68" width="14" height="400" fill="#F4F3EF" />
                <rect x="184" y="182" width="14" height="286" fill="#F4F3EF" />
                <rect x="358" y="182" width="14" height="286" fill="#F4F3EF" />
                <rect x="372" y="68" width="14" height="400" fill="#F4F3EF" />
                <rect x="442" y="68" width="14" height="400" fill="#F4F3EF" />
                <rect x="512" y="68" width="14" height="400" fill="#F4F3EF" />
                <rect x="198" y="150" width="160" height="16" fill="#9A5515" fillOpacity="0.18" />
                <rect x="198" y="166" width="160" height="16" fill="#9A5515" fillOpacity="0.18" />
                <rect x="270" y="68" width="14" height="82" fill="#F4F3EF" />
                <rect x="198" y="300" width="160" height="14" fill="#F4F3EF" />
                <rect x="270" y="314" width="14" height="154" fill="#F4F3EF" />
                <rect x="198" y="182" width="160" height="118" strokeDasharray="4 5" strokeWidth="1" />
                <g strokeWidth="1">
                  <line x1="37" y1="502" x2="107" y2="502" />
                  <line x1="37" y1="496" x2="37" y2="508" />
                  <line x1="107" y1="496" x2="107" y2="508" />
                </g>
                <text
                  x="72"
                  y="518"
                  textAnchor="middle"
                  fontFamily="IBM Plex Mono, monospace"
                  fontSize="11"
                  fill="#4F5458"
                  stroke="none"
                >
                  16″ O.C.
                </text>
              </svg>
            </div>
          </div>
        </section>

        {/* REGISTRATION STRIP */}
        <section
          aria-label="Business registration"
          style={{ borderTop: "1px solid #D9D8D2", borderBottom: "1px solid #D9D8D2" }}
        >
          <div
            className="wrap reg-strip"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(5,1fr)",
            }}
          >
            <div
              style={{ padding: "28px 0", display: "flex", flexDirection: "column", gap: "8px" }}
            >
              <span className="mono">In business since</span>
              <span style={{ fontWeight: 600, fontSize: "18px" }}>2005</span>
            </div>
            <div
              style={{ padding: "28px 0", display: "flex", flexDirection: "column", gap: "8px" }}
            >
              <span className="mono">Based in</span>
              <span style={{ fontWeight: 600, fontSize: "18px" }}>Pickering, Ontario</span>
            </div>
            <div
              style={{ padding: "28px 0", display: "flex", flexDirection: "column", gap: "8px" }}
            >
              <span className="mono">Business no. (L.B.N.)</span>
              <span style={{ fontWeight: 600, fontSize: "18px" }}>83606-6233</span>
            </div>
            <div
              style={{ padding: "28px 0", display: "flex", flexDirection: "column", gap: "8px" }}
            >
              <span className="mono">GST</span>
              <span style={{ fontWeight: 600, fontSize: "18px" }}>83606-6233-RT0001</span>
            </div>
            <div
              style={{ padding: "28px 0", display: "flex", flexDirection: "column", gap: "8px" }}
            >
              <span className="mono">WSIB</span>
              <span style={{ fontWeight: 600, fontSize: "18px" }}>5248139</span>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section
          id="about"
          className="wrap"
          style={{ paddingTop: "clamp(64px,9vw,120px)", paddingBottom: "clamp(64px,9vw,120px)" }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(min(340px,100%),1fr))",
              gap: "clamp(32px,6vw,80px)",
              alignItems: "start",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <p className="eyebrow">About us</p>
              <h2 className="h2">Residential wood framing, done right.</h2>
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "24px",
                fontSize: "19px",
                color: "#4F5458",
              }}
            >
              <p style={{ margin: 0 }}>
                At Memory Homes, we specialize in residential wood framing, delivering quality
                craftsmanship, precision, and structural reliability for every project. We&apos;ve
                been serving homeowners and builders since 2005.
              </p>
              <p style={{ margin: 0 }}>
                With expertise in custom home construction, foundations, and excavation, we are
                committed to helping homeowners and builders bring their visions to life.
              </p>
              <p
                className="display"
                style={{
                  margin: 0,
                  paddingTop: "24px",
                  borderTop: "1px solid #D9D8D2",
                  fontSize: "clamp(28px,3vw,38px)",
                  lineHeight: 1.15,
                  color: "#15181A",
                }}
              >
                From the first foundation to the final framing details, we take pride in building
                the structures where lasting memories begin.
              </p>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section
          id="services"
          style={{
            background: "#ECEAE3",
            borderTop: "1px solid #D9D8D2",
            borderBottom: "1px solid #D9D8D2",
          }}
        >
          <div
            className="wrap"
            style={{ paddingTop: "clamp(64px,9vw,120px)", paddingBottom: "clamp(64px,9vw,120px)" }}
          >
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "flex-end",
                justifyContent: "space-between",
                gap: "24px",
                marginBottom: "48px",
              }}
            >
              <div style={{ display: "flex", flexDirection: "column", gap: "16px", maxWidth: "640px" }}>
                <p className="eyebrow">Our services</p>
                <h2 className="h2">From the ground up.</h2>
              </div>
              <Link
                className="link-arrow"
                href="/services"
                style={{ fontWeight: 600, borderBottom: "1.5px solid #15181A", padding: "4px 0" }}
              >
                All services
              </Link>
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit,minmax(min(250px,100%),1fr))",
                gap: "1px",
                background: "#CFCDC4",
                border: "1px solid #CFCDC4",
              }}
            >
              {[
                { num: "01 · Our specialty", title: "Residential Framing", desc: "Precision framing for custom homes, new builds, and additions.", accent: true },
                { num: "02", title: "Custom Home Construction", desc: "Helping bring unique residential projects to life with quality workmanship.", accent: false },
                { num: "03", title: "Excavation", desc: "Preparing residential sites for the next stage of construction.", accent: false },
                { num: "04", title: "Foundations", desc: "Building the strong foundations every great home needs.", accent: false },
              ].map((s) => (
                <Link
                  key={s.num}
                  className="card"
                  href="/services"
                  style={{
                    background: "#F4F3EF",
                    padding: "36px 28px 40px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "14px",
                  }}
                >
                  <span className="mono" style={s.accent ? { color: "#9A5515" } : {}}>
                    {s.num}
                  </span>
                  <h3 className="display" style={{ margin: 0, fontSize: "32px", lineHeight: 1.05 }}>
                    {s.title}
                  </h3>
                  <p style={{ margin: 0, color: "#4F5458" }}>{s.desc}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* GALLERY PREVIEW */}
        <section
          id="work"
          className="wrap"
          style={{ paddingTop: "clamp(64px,9vw,120px)", paddingBottom: "clamp(64px,9vw,120px)" }}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "flex-end",
              justifyContent: "space-between",
              gap: "24px",
              marginBottom: "48px",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: "16px", maxWidth: "720px" }}>
              <p className="eyebrow">Project gallery</p>
              <h2 className="h2">Built with precision. Built to last.</h2>
            </div>
            <Link
              className="link-arrow"
              href="/gallery"
              style={{ fontWeight: 600, borderBottom: "1.5px solid #15181A", padding: "4px 0" }}
            >
              View the gallery
            </Link>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(min(320px,100%),1fr))",
              gap: "32px",
            }}
          >
            <Link href="/gallery" style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <img
                src="/images/02-townhouse-framing-street-view.png"
                alt="Townhouse wood framing under construction"
                style={{ display: "block", width: "100%", aspectRatio: "4/3", objectFit: "cover" }}
              />
              <h3 className="display" style={{ margin: 0, fontSize: "30px", lineHeight: 1.05 }}>
                Residential Framing
              </h3>
            </Link>
            <Link href="/gallery" style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <img
                src="/images/01-front-exterior.png"
                alt="Completed custom home front exterior"
                style={{ display: "block", width: "100%", aspectRatio: "4/3", objectFit: "cover" }}
              />
              <h3 className="display" style={{ margin: 0, fontSize: "30px", lineHeight: 1.05 }}>
                Custom Home Projects
              </h3>
            </Link>
            <Link href="/gallery" style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <img
                src="/images/01-waterproofed-foundation.jpg"
                alt="Waterproofed concrete foundation"
                style={{ display: "block", width: "100%", aspectRatio: "4/3", objectFit: "cover" }}
              />
              <h3 className="display" style={{ margin: 0, fontSize: "30px", lineHeight: 1.05 }}>
                Foundations
              </h3>
            </Link>
          </div>
        </section>
      </main>

      <CTASection />
      <Footer />
    </>
  );
}

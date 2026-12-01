import Link from "next/link";
import Nav from "@/components/Nav";

export async function generateStaticParams() {
  return [{ city: "pickering" }];
}

export async function generateMetadata({ params }: { params: Promise<{ city: string }> }) {
  const { city } = await params;
  const cityName = city.charAt(0).toUpperCase() + city.slice(1);
  return {
    title: `Framing Contractor in ${cityName} | Memory Homes`,
    description: `Memory Homes provides residential wood framing and construction services in ${cityName}, Ontario and the surrounding Durham Region.`,
  };
}

const cityData: Record<
  string,
  {
    name: string;
    province: string;
    summary: string;
    nearby: string[];
  }
> = {
  pickering: {
    name: "Pickering",
    province: "Ontario",
    summary:
      "We frame custom homes, new residential builds, and additions for homeowners and builders throughout Pickering and the surrounding Durham Region.",
    nearby: ["Ajax", "Whitby", "Oshawa", "Toronto"],
  },
};

export default async function CityPage({ params }: { params: Promise<{ city: string }> }) {
  const { city } = await params;
  const data = cityData[city] ?? {
    name: city.charAt(0).toUpperCase() + city.slice(1),
    province: "Ontario",
    summary: "We provide residential wood framing and construction services in this area.",
    nearby: [],
  };

  return (
    <>
      <Nav />
      <main>
        {/* HERO */}
        <section
          className="wrap"
          style={{ paddingTop: "clamp(40px,6vw,72px)", paddingBottom: "clamp(48px,7vw,88px)" }}
        >
          <p className="mono" style={{ margin: "0 0 32px" }}>
            <Link href="/" style={{ textDecoration: "underline", textUnderlineOffset: "4px" }}>
              Home
            </Link>
            &nbsp;/&nbsp;Locations&nbsp;/&nbsp;{data.name}
          </p>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(min(440px,100%),1fr))",
              gap: "clamp(40px,6vw,72px)",
              alignItems: "center",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
              <p className="eyebrow">
                Framing contractor · {data.name}, {data.province}
              </p>
              <h1
                style={{
                  margin: 0,
                  fontSize: "clamp(40px,5.4vw,72px)",
                  lineHeight: 1.04,
                  letterSpacing: "-0.035em",
                  fontWeight: 600,
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                }}
              >
                Framing contractor in {data.name}.
              </h1>
              <p style={{ margin: 0, maxWidth: "520px", fontSize: "19px", color: "#4F5458" }}>
                {data.summary}
              </p>
              <div style={{ paddingTop: "8px" }}>
                <Link className="btn btn-primary" href="#contact">
                  Request a bid in {data.name}
                </Link>
              </div>
            </div>
            <div className="photo" style={{ aspectRatio: "4/3" }}>
              Photo · local project in {data.name}
            </div>
          </div>
        </section>

        {/* SERVICES IN CITY */}
        <section style={{ borderTop: "1px solid #D9D8D2" }}>
          <div
            className="wrap"
            style={{
              paddingTop: "clamp(56px,8vw,104px)",
              paddingBottom: "clamp(56px,8vw,104px)",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(min(340px,100%),1fr))",
              gap: "clamp(32px,6vw,80px)",
              alignItems: "start",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <p className="eyebrow">01 — Services</p>
              <h2 className="h2">What we frame in {data.name}.</h2>
            </div>
            <div style={{ borderBottom: "1px solid #D9D8D2" }}>
              {[
                "New residential",
                "Additions & renovations",
                "Multifamily",
                "Commercial",
                "Trusses & sheathing",
                "Structural repair",
              ].map((svc) => (
                <Link key={svc} className="svc" href="/services">
                  <span>{svc}</span>
                  <span aria-hidden="true">→</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* LOCAL WORK */}
        <section
          style={{
            background: "#ECEAE3",
            borderTop: "1px solid #D9D8D2",
            borderBottom: "1px solid #D9D8D2",
          }}
        >
          <div
            className="wrap"
            style={{
              paddingTop: "clamp(56px,8vw,104px)",
              paddingBottom: "clamp(56px,8vw,104px)",
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "16px",
                maxWidth: "640px",
                marginBottom: "48px",
              }}
            >
              <p className="eyebrow">02 — Local work</p>
              <h2 className="h2">Recent projects near {data.name}.</h2>
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit,minmax(min(340px,100%),1fr))",
                gap: "32px",
              }}
            >
              {[
                { name: "Rosebank Rd New Build", meta: "Owner-builder · Rosebank · 2,400 sq ft" },
                { name: "Finch Ave Custom Home", meta: "Private client · West Shore · 3,100 sq ft" },
                { name: "Oakwood Addition", meta: "General contractor · Bay Ridges · Addition" },
              ].map((project) => (
                <article key={project.name} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                  <div
                    className="photo"
                    style={{
                      aspectRatio: "4/3",
                      background: "repeating-linear-gradient(135deg,#DFDDD4 0 12px,#E4E2DA 12px 24px)",
                    }}
                  >
                    Photo
                  </div>
                  <div>
                    <h3
                      style={{
                        margin: 0,
                        fontSize: "21px",
                        fontWeight: 600,
                        letterSpacing: "-0.01em",
                      }}
                    >
                      {project.name}
                    </h3>
                    <p style={{ margin: "4px 0 0", color: "#4F5458", fontSize: "15px" }}>
                      {project.meta}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SERVICE AREA */}
        <section
          className="wrap"
          style={{ paddingTop: "clamp(56px,8vw,104px)", paddingBottom: "clamp(56px,8vw,104px)" }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(min(340px,100%),1fr))",
              gap: "clamp(32px,6vw,80px)",
              alignItems: "start",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
              <p className="eyebrow">03 — Service area</p>
              <h2 className="h2">Serving {data.name} and nearby.</h2>
              <p style={{ margin: 0, color: "#4F5458", maxWidth: "440px" }}>
                We serve {data.name} and the surrounding Durham Region. We travel for large projects
                across the GTA — contact us to discuss your location.
              </p>
              <ul
                style={{
                  margin: 0,
                  padding: 0,
                  listStyle: "none",
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit,minmax(min(160px,100%),1fr))",
                  gap: "0 24px",
                  maxWidth: "480px",
                }}
              >
                {data.nearby.map((city) => (
                  <li
                    key={city}
                    style={{ padding: "12px 0", borderTop: "1px solid #D9D8D2", fontWeight: 600 }}
                  >
                    {city}
                  </li>
                ))}
              </ul>
            </div>
            <div
              className="photo"
              style={{ aspectRatio: "1/1", maxHeight: "520px", width: "100%" }}
            >
              Map · service area
            </div>
          </div>
        </section>
      </main>

      {/* CTA */}
      <section id="contact" style={{ background: "#15181A", color: "#F4F3EF" }}>
        <div
          className="wrap"
          style={{
            paddingTop: "clamp(56px,8vw,96px)",
            paddingBottom: "clamp(56px,8vw,96px)",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "32px",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "16px", maxWidth: "640px" }}>
            <h2 className="h2">Building in {data.name}? Send the plans.</h2>
            <p style={{ margin: 0, color: "#BFC2C4" }}>
              An estimator will reply within 1–2 business days. Or call (905) 706-5175.
            </p>
          </div>
          <Link className="btn btn-primary" href="/contact">
            Request a Quote
          </Link>
        </div>
      </section>

      {/* SLIM FOOTER */}
      <footer style={{ background: "#15181A", color: "#BFC2C4", borderTop: "1px solid #3A3F43" }}>
        <div
          className="wrap"
          style={{
            paddingTop: "40px",
            paddingBottom: "40px",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            gap: "24px",
            fontSize: "15px",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <span style={{ color: "#F4F3EF", fontWeight: 700, fontSize: "18px" }}>
              Memory Homes
            </span>
            <span>WSIB 5248139</span>
          </div>
          <div
            style={{ display: "flex", flexWrap: "wrap", gap: "8px 28px", alignItems: "flex-start" }}
          >
            <Link href="/services">Services</Link>
            <Link href="/gallery">Gallery</Link>
            <Link href="/contact">Contact</Link>
          </div>
          <span>© 2026 Memory Homes</span>
        </div>
      </footer>
    </>
  );
}

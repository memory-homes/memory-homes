import Link from "next/link";
import Nav from "@/components/Nav";
import ApplyForm from "./ApplyForm";

export const metadata = {
  title: "Careers | Memory Homes",
  description: "Join the Memory Homes framing crew in Pickering and Durham Region. We're hiring framers, laborers, and apprentice framers.",
};

export default function CareersPage() {
  return (
    <>
      <Nav />
      <main>
        {/* HERO */}
        <section
          className="wrap"
          style={{ paddingTop: "clamp(48px,8vw,104px)", paddingBottom: "clamp(48px,7vw,88px)" }}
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
              <p className="eyebrow">Careers · Durham Region</p>
              <h1
                style={{
                  margin: 0,
                  fontSize: "clamp(44px,6.2vw,84px)",
                  lineHeight: 1.02,
                  letterSpacing: "-0.035em",
                  fontWeight: 600,
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                }}
              >
                Join our framing crew.
              </h1>
              <p style={{ margin: 0, maxWidth: "520px", fontSize: "19px", color: "#4F5458" }}>
                We&apos;re growing and looking for experienced framers and laborers to join our team
                in the Pickering and Durham Region area.
              </p>
              <div style={{ paddingTop: "8px" }}>
                <Link className="btn btn-primary" href="#apply">
                  Apply now
                </Link>
              </div>
            </div>
            <div className="photo">Photo · crew on site</div>
          </div>
        </section>

        {/* OPEN ROLES */}
        <section id="roles" style={{ borderTop: "1px solid #D9D8D2" }}>
          <div
            className="wrap"
            style={{ paddingTop: "clamp(56px,8vw,104px)", paddingBottom: "clamp(56px,8vw,104px)" }}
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
              <p className="eyebrow">01 — Open roles</p>
              <h2 className="h2">Where we&apos;re hiring.</h2>
            </div>
            <div style={{ borderBottom: "1px solid #D9D8D2" }}>
              {[
                { title: "Framer", location: "Pickering, ON", type: "Full-time" },
                { title: "Laborer", location: "Pickering, ON", type: "Full-time / contract" },
                { title: "Apprentice Framer", location: "Pickering, ON", type: "Full-time" },
              ].map((role) => (
                <Link key={role.title} className="role" href="#apply">
                  <span className="role-title">{role.title}</span>
                  <span className="role-meta">{role.location}</span>
                  <span className="role-meta">{role.type}</span>
                  <span style={{ fontWeight: 600, color: "#9A5515" }}>Apply →</span>
                </Link>
              ))}
            </div>
            <p style={{ margin: "24px 0 0", color: "#4F5458" }}>
              Don&apos;t see your trade? Apply below and tell us what you do.
            </p>
          </div>
        </section>

        {/* WHAT WE OFFER */}
        <section
          style={{
            background: "#ECEAE3",
            borderTop: "1px solid #D9D8D2",
            borderBottom: "1px solid #D9D8D2",
          }}
        >
          <div
            className="wrap"
            style={{ paddingTop: "clamp(56px,8vw,104px)", paddingBottom: "clamp(56px,8vw,104px)" }}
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
              <p className="eyebrow">02 — Working here</p>
              <h2 className="h2">What we offer.</h2>
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit,minmax(min(240px,100%),1fr))",
                gap: "32px",
              }}
            >
              {[
                {
                  title: "Pay",
                  body: "Competitive hourly rates based on experience, paid weekly.",
                },
                {
                  title: "Safety & training",
                  body: "WSIB coverage, safety gear provided, and on-site training for new hires.",
                },
                {
                  title: "Steady work",
                  body: "Active project pipeline with consistent hours throughout the season.",
                },
                {
                  title: "Growth",
                  body: "Opportunities to move into crew lead and foreman roles as we grow.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  style={{
                    borderTop: "2px solid #15181A",
                    paddingTop: "20px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "10px",
                  }}
                >
                  <h3
                    style={{
                      margin: 0,
                      fontSize: "21px",
                      lineHeight: 1.25,
                      fontWeight: 600,
                      letterSpacing: "-0.01em",
                    }}
                  >
                    {item.title}
                  </h3>
                  <p style={{ margin: 0, color: "#4F5458" }}>{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* APPLY */}
      <section id="apply" style={{ background: "#15181A", color: "#F4F3EF" }}>
        <div
          className="wrap"
          style={{
            paddingTop: "clamp(64px,9vw,120px)",
            paddingBottom: "clamp(64px,9vw,120px)",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(min(420px,100%),1fr))",
            gap: "clamp(40px,6vw,80px)",
            alignItems: "start",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            <p className="eyebrow" style={{ color: "#E0A15A" }}>
              03 — Apply
            </p>
            <h2 className="h2">Tell us about your experience.</h2>
            <p style={{ margin: 0, maxWidth: "460px", color: "#BFC2C4" }}>
              Send a few details and a resume if you have one. We&apos;ll reply within 2–3 business
              days. Or call (905) 706-5175.
            </p>
          </div>
          <ApplyForm />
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

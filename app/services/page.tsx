import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";

export const metadata = {
  title: "Services | Memory Homes",
  description:
    "Residential wood framing, custom home construction, excavation, and foundation construction in Pickering, Ontario.",
};

export default function ServicesPage() {
  return (
    <>
      <Nav />
      <main>
        {/* HERO */}
        <section
          className="wrap"
          style={{ paddingTop: "clamp(48px,8vw,96px)", paddingBottom: "clamp(48px,7vw,80px)" }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "24px", maxWidth: "820px" }}>
            <p className="eyebrow">Our services</p>
            <h1
              className="display"
              style={{
                margin: 0,
                fontSize: "clamp(50px,6.6vw,92px)",
                lineHeight: 0.98,
                letterSpacing: "-0.015em",
              }}
            >
              Everything a home needs, from the ground up.
            </h1>
            <p style={{ margin: 0, maxWidth: "600px", fontSize: "19px", color: "#4F5458" }}>
              Wood framing is at the heart of what we do. Around it, we offer custom home
              construction, excavation, and foundations for homeowners and builders.
            </p>
          </div>
        </section>

        {/* SERVICE 1 */}
        <section style={{ borderTop: "1px solid #D9D8D2" }}>
          <div
            className="wrap"
            style={{
              paddingTop: "clamp(48px,7vw,88px)",
              paddingBottom: "clamp(48px,7vw,88px)",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(min(340px,100%),1fr))",
              gap: "clamp(32px,6vw,80px)",
              alignItems: "center",
            }}
          >
            <img
              src="/images/01-exposed-wood-framing.png"
              alt="Exposed wood framing interior"
              style={{ display: "block", width: "100%", aspectRatio: "4/3", objectFit: "cover" }}
            />
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              <span className="mono" style={{ color: "#9A5515" }}>01 · Our specialty</span>
              <h2 className="h2">Residential Wood Framing</h2>
              <p style={{ margin: 0, fontSize: "19px", color: "#4F5458" }}>
                Wood framing is at the heart of what we do. We specialize in structural framing for
                custom homes, new residential developments, additions, and renovations. Our focus is
                on precision, quality workmanship, and building strong structures that stand the
                test of time.
              </p>
              <Link
                className="link-arrow"
                href="/gallery"
                style={{
                  alignSelf: "flex-start",
                  fontWeight: 600,
                  borderBottom: "1.5px solid #15181A",
                  padding: "4px 0",
                }}
              >
                See framing projects
              </Link>
            </div>
          </div>
        </section>

        {/* SERVICE 2 */}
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
              paddingTop: "clamp(48px,7vw,88px)",
              paddingBottom: "clamp(48px,7vw,88px)",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(min(340px,100%),1fr))",
              gap: "clamp(32px,6vw,80px)",
              alignItems: "center",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              <span className="mono">02</span>
              <h2 className="h2">Custom Home Construction</h2>
              <p style={{ margin: 0, fontSize: "19px", color: "#4F5458" }}>
                We help bring custom home projects to life through quality construction and
                attention to detail. Working with homeowners, builders, and other construction
                professionals, we focus on delivering results that meet each project&apos;s unique
                requirements.
              </p>
              <Link
                className="link-arrow"
                href="/gallery"
                style={{
                  alignSelf: "flex-start",
                  fontWeight: 600,
                  borderBottom: "1.5px solid #15181A",
                  padding: "4px 0",
                }}
              >
                See custom homes
              </Link>
            </div>
            <img
              src="/images/01-front-exterior.png"
              alt="Completed custom home front exterior"
              style={{ display: "block", width: "100%", aspectRatio: "4/3", objectFit: "cover" }}
            />
          </div>
        </section>

        {/* SERVICE 3 */}
        <section>
          <div
            className="wrap"
            style={{
              paddingTop: "clamp(48px,7vw,88px)",
              paddingBottom: "clamp(48px,7vw,88px)",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(min(340px,100%),1fr))",
              gap: "clamp(32px,6vw,80px)",
              alignItems: "center",
            }}
          >
            <img
              src="/images/03-foundation-panorama.jpg"
              alt="Foundation excavation panorama"
              style={{ display: "block", width: "100%", aspectRatio: "4/3", objectFit: "cover" }}
            />
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              <span className="mono">03</span>
              <h2 className="h2">Excavation &amp; Site Preparation</h2>
              <p style={{ margin: 0, fontSize: "19px", color: "#4F5458" }}>
                We provide excavation and site preparation services for residential construction
                projects, including foundation excavation, grading, and site preparation to
                establish a solid starting point for construction.
              </p>
              <Link
                className="link-arrow"
                href="/gallery"
                style={{
                  alignSelf: "flex-start",
                  fontWeight: 600,
                  borderBottom: "1.5px solid #15181A",
                  padding: "4px 0",
                }}
              >
                See site work
              </Link>
            </div>
          </div>
        </section>

        {/* SERVICE 4 */}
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
              paddingTop: "clamp(48px,7vw,88px)",
              paddingBottom: "clamp(48px,7vw,88px)",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(min(340px,100%),1fr))",
              gap: "clamp(32px,6vw,80px)",
              alignItems: "center",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              <span className="mono">04</span>
              <h2 className="h2">Foundation Construction</h2>
              <p style={{ margin: 0, fontSize: "19px", color: "#4F5458" }}>
                A strong home starts with a solid foundation. We provide residential foundation
                construction services, focusing on quality, structural integrity, and dependable
                workmanship.
              </p>
              <Link
                className="link-arrow"
                href="/gallery"
                style={{
                  alignSelf: "flex-start",
                  fontWeight: 600,
                  borderBottom: "1.5px solid #15181A",
                  padding: "4px 0",
                }}
              >
                See foundations
              </Link>
            </div>
            <img
              src="/images/02-concrete-foundation.jpg"
              alt="Poured concrete foundation"
              style={{ display: "block", width: "100%", aspectRatio: "4/3", objectFit: "cover" }}
            />
          </div>
        </section>
      </main>

      <CTASection />
      <Footer />
    </>
  );
}

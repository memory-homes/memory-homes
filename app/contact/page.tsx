import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import ContactForm from "./ContactForm";

export const metadata = {
  title: "Contact | Memory Homes",
  description: "Get in touch with Memory Homes to request a quote for residential framing and construction in Pickering, Ontario.",
};

export default function ContactPage() {
  return (
    <>
      <Nav />
      <main>
        <section
          className="wrap"
          style={{
            paddingTop: "clamp(48px,8vw,96px)",
            paddingBottom: "clamp(64px,9vw,112px)",
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(min(420px,100%),1fr))",
              gap: "clamp(40px,6vw,88px)",
              alignItems: "start",
            }}
          >
            {/* LEFT */}
            <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
                <p className="eyebrow">Contact us</p>
                <h1
                  className="display"
                  style={{
                    margin: 0,
                    fontSize: "clamp(50px,6.2vw,88px)",
                    lineHeight: 0.98,
                    letterSpacing: "-0.015em",
                  }}
                >
                  Let&apos;s build something great together.
                </h1>
                <p style={{ margin: 0, maxWidth: "520px", fontSize: "19px", color: "#4F5458" }}>
                  Planning your next residential project? Contact Memory Homes to discuss your
                  framing and construction needs.
                </p>
              </div>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  maxWidth: "520px",
                  borderBottom: "1px solid #D9D8D2",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    justifyContent: "space-between",
                    gap: "6px 24px",
                    padding: "18px 0",
                    borderTop: "1px solid #D9D8D2",
                  }}
                >
                  <span className="mono" style={{ paddingTop: "5px" }}>Email</span>
                  <Link
                    className="cl"
                    href="mailto:memoryhomes@outlook.com"
                    style={{ fontWeight: 600 }}
                  >
                    memoryhomes@outlook.com
                  </Link>
                </div>
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    justifyContent: "space-between",
                    gap: "6px 24px",
                    padding: "18px 0",
                    borderTop: "1px solid #D9D8D2",
                  }}
                >
                  <span className="mono" style={{ paddingTop: "5px" }}>Phone</span>
                  <Link className="cl" href="tel:+19057065175" style={{ fontWeight: 600 }}>
                    (905) 706-5175
                  </Link>
                </div>
              </div>
            </div>

            {/* RIGHT */}
            <ContactForm />
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

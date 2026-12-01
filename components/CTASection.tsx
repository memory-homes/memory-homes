import Link from "next/link";

export default function CTASection() {
  return (
    <section style={{ background: "#15181A", color: "#F4F3EF" }}>
      <div
        className="wrap"
        style={{
          paddingTop: "clamp(64px,9vw,112px)",
          paddingBottom: "clamp(64px,9vw,112px)",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "40px",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "680px" }}>
          <h2 className="h2">Let&apos;s build something great together.</h2>
          <p style={{ margin: 0, color: "#BFC2C4", fontSize: "19px", textWrap: "pretty" as never }}>
            Planning your next residential project? Contact Memory Homes to discuss your framing and
            construction needs.
          </p>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "16px 28px" }}>
          <Link className="btn btn-primary" href="/contact">
            Request a Quote
          </Link>
          <Link
            href="tel:+19057065175"
            style={{ fontWeight: 600, borderBottom: "1.5px solid #F4F3EF", padding: "4px 0" }}
          >
            (905) 706-5175
          </Link>
        </div>
      </div>
    </section>
  );
}

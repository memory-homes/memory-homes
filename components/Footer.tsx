import Link from "next/link";

export default function Footer() {
  return (
    <footer style={{ background: "#15181A", color: "#BFC2C4", borderTop: "1px solid #3A3F43" }}>
      <div
        className="wrap"
        style={{
          paddingTop: "56px",
          paddingBottom: "40px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(min(240px,100%),1fr))",
          gap: "40px 32px",
          fontSize: "15px",
        }}
      >
        <img
          src="/images/logo-footer.png"
          alt="Memory Homes — Building Dreams. Creating Memories."
          style={{ width: "200px", maxWidth: "100%", height: "auto" }}
        />
        <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
          <span className="mono" style={{ color: "#8F9498", marginBottom: "6px" }}>
            Contact
          </span>
          <Link href="mailto:memoryhomes@outlook.com">memoryhomes@outlook.com</Link>
          <Link href="tel:+19057065175">(905) 706-5175</Link>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
          <span className="mono" style={{ color: "#8F9498", marginBottom: "6px" }}>
            Pages
          </span>
          <Link href="/services">Services</Link>
          <Link href="/gallery">Gallery</Link>
          <Link href="/contact">Contact</Link>
        </div>
      </div>
      <div
        className="wrap"
        style={{
          paddingTop: "20px",
          paddingBottom: "28px",
          borderTop: "1px solid #2A2F33",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          gap: "8px 24px",
          fontSize: "13px",
          color: "#8F9498",
        }}
      >
        <span style={{ overflowWrap: "break-word" }}>Framing Custom Homes · L.B.N. 83606-6233 · GST 83606-6233-RT0001 · WSIB 5248139</span>
        <span>© 2026 Memory Homes</span>
      </div>
    </footer>
  );
}

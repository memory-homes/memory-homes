import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";
import GalleryClient from "./GalleryClient";

export const metadata = {
  title: "Gallery | Memory Homes",
  description: "Browse Memory Homes project gallery — residential framing, custom homes, excavation, and foundations.",
};

export default function GalleryPage() {
  return (
    <>
      <Nav />
      <main>
        {/* HERO */}
        <section
          className="wrap"
          style={{ paddingTop: "clamp(48px,8vw,96px)", paddingBottom: "clamp(40px,6vw,64px)" }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(min(340px,100%),1fr))",
              gap: "clamp(24px,6vw,80px)",
              alignItems: "end",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
              <p className="eyebrow">Project gallery</p>
              <h1
                className="display"
                style={{
                  margin: 0,
                  fontSize: "clamp(50px,6.6vw,92px)",
                  lineHeight: 0.98,
                  letterSpacing: "-0.015em",
                }}
              >
                Built with precision. Built to last.
              </h1>
            </div>
            <p style={{ margin: 0, maxWidth: "520px", fontSize: "19px", color: "#4F5458" }}>
              We believe that every successful project starts with a strong structure. At Memory
              Homes, we take pride in our attention to detail, dependable workmanship, and
              commitment to delivering quality results.
            </p>
          </div>
        </section>

        <GalleryClient />
      </main>

      <CTASection />
      <Footer />
    </>
  );
}

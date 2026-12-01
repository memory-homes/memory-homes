"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Close menu on route change
  useEffect(() => { setOpen(false); }, [pathname]);

  // Prevent body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const linkStyle = (href: string): React.CSSProperties => {
    const isActive = pathname === href;
    return isActive
      ? { color: "#15181A", textDecoration: "underline", textUnderlineOffset: "6px" }
      : {};
  };

  return (
    <>
      <header style={{ borderBottom: "1px solid #D9D8D2", position: "relative", zIndex: 100 }}>
        <div
          className="wrap"
          style={{
            minHeight: "88px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "24px",
          }}
        >
          <Link
            href="/"
            aria-label="Memory Homes home"
            style={{ display: "flex", alignItems: "center", gap: "14px" }}
          >
            <img src="/images/logo.png" alt="" style={{ height: "52px", width: "auto", display: "block" }} />
            <span className="display" style={{ fontWeight: 700, fontSize: "25px", letterSpacing: "0.08em", lineHeight: 1 }}>
              MEMORY HOMES
            </span>
          </Link>

          {/* Desktop nav */}
          <nav aria-label="Primary" className="nav-links" style={{ fontSize: "16px", color: "#4F5458" }}>
            <Link className="nav-link" href="/services" aria-current={pathname === "/services" ? "page" : undefined} style={linkStyle("/services")}>Services</Link>
            <Link className="nav-link" href="/gallery" aria-current={pathname === "/gallery" ? "page" : undefined} style={linkStyle("/gallery")}>Gallery</Link>
            <Link className="nav-link" href="/contact" aria-current={pathname === "/contact" ? "page" : undefined} style={linkStyle("/contact")}>Contact</Link>
          </nav>
          <Link className="btn btn-primary btn-sm nav-cta" href="/contact">Request a Quote</Link>

          {/* Hamburger — mobile only */}
          <button
            className="nav-hamburger"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#15181A" strokeWidth="1.5" strokeLinecap="round">
                <line x1="5" y1="5" x2="19" y2="19" />
                <line x1="19" y1="5" x2="5" y2="19" />
              </svg>
            ) : (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#15181A" strokeWidth="1.5" strokeLinecap="round">
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            )}
          </button>
        </div>
      </header>

      {/* Mobile drawer */}
      {open && (
        <div
          style={{
            position: "fixed", inset: 0, zIndex: 99,
            background: "#F4F3EF",
            display: "flex", flexDirection: "column",
            paddingTop: "88px",
          }}
        >
          <nav style={{ display: "flex", flexDirection: "column", padding: "8px 0" }}>
            {[
              { href: "/services", label: "Services" },
              { href: "/gallery", label: "Gallery" },
              { href: "/contact", label: "Contact" },
            ].map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                style={{
                  padding: "20px clamp(20px,4vw,48px)",
                  fontSize: "28px",
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontWeight: 600,
                  borderBottom: "1px solid #D9D8D2",
                  color: pathname === href ? "#9A5515" : "#15181A",
                }}
              >
                {label}
              </Link>
            ))}
          </nav>
          <div style={{ padding: "32px clamp(20px,4vw,48px)" }}>
            <Link className="btn btn-primary" href="/contact" style={{ width: "100%", boxSizing: "border-box" }}>
              Request a Quote
            </Link>
          </div>
        </div>
      )}
    </>
  );
}

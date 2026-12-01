"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Nav() {
  const pathname = usePathname();

  const linkStyle = (href: string): React.CSSProperties => {
    const isActive = pathname === href;
    return isActive
      ? { color: "#15181A", textDecoration: "underline", textUnderlineOffset: "6px" }
      : {};
  };

  return (
    <header style={{ borderBottom: "1px solid #D9D8D2" }}>
      <div
        className="wrap"
        style={{
          minHeight: "88px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "24px",
          flexWrap: "wrap",
        }}
      >
        <Link
          href="/"
          aria-label="Memory Homes home"
          style={{ display: "flex", alignItems: "center", gap: "14px" }}
        >
          <img
            src="/images/logo.png"
            alt=""
            style={{ height: "52px", width: "auto", display: "block" }}
          />
          <span
            className="display"
            style={{
              fontWeight: 700,
              fontSize: "25px",
              letterSpacing: "0.08em",
              lineHeight: 1,
            }}
          >
            MEMORY HOMES
          </span>
        </Link>
        <nav
          aria-label="Primary"
          className="nav-links"
          style={{ fontSize: "16px", color: "#4F5458" }}
        >
          <Link
            className="nav-link"
            href="/services"
            aria-current={pathname === "/services" ? "page" : undefined}
            style={linkStyle("/services")}
          >
            Services
          </Link>
          <Link
            className="nav-link"
            href="/gallery"
            aria-current={pathname === "/gallery" ? "page" : undefined}
            style={linkStyle("/gallery")}
          >
            Gallery
          </Link>
          <Link
            className="nav-link"
            href="/contact"
            aria-current={pathname === "/contact" ? "page" : undefined}
            style={linkStyle("/contact")}
          >
            Contact
          </Link>
        </nav>
        <Link className="btn btn-primary btn-sm" href="/contact">
          Request a Quote
        </Link>
      </div>
    </header>
  );
}

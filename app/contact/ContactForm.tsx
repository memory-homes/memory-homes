"use client";

import { useState, useRef, FormEvent, ChangeEvent, useEffect } from "react";
import { IoLogoWhatsapp } from "react-icons/io";

type FileEntry = { file: File; preview: string | null };

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [entries, setEntries] = useState<FileEntry[]>([]);

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const typeRef = useRef<HTMLSelectElement>(null);
  const locRef = useRef<HTMLInputElement>(null);
  const msgRef = useRef<HTMLTextAreaElement>(null);

  function handleFiles(e: ChangeEvent<HTMLInputElement>) {
    const selected = Array.from(e.target.files ?? []);
    const newEntries: FileEntry[] = selected
      .filter((f) => !entries.some((ex) => ex.file.name === f.name))
      .map((file) => ({
        file,
        preview: file.type.startsWith("image/") ? URL.createObjectURL(file) : null,
      }));
    setEntries((prev) => [...prev, ...newEntries]);
    e.target.value = "";
  }

  function removeEntry(name: string) {
    setEntries((prev) => {
      const removed = prev.find((e) => e.file.name === name);
      if (removed?.preview) URL.revokeObjectURL(removed.preview);
      return prev.filter((e) => e.file.name !== name);
    });
  }

  useEffect(() => {
    return () => entries.forEach((e) => { if (e.preview) URL.revokeObjectURL(e.preview); });
  }, []);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const attachments = await Promise.all(
        entries.map(async ({ file }) => {
          const buffer = await file.arrayBuffer();
          const base64 = btoa(String.fromCharCode(...new Uint8Array(buffer)));
          return { filename: file.name, content: base64 };
        })
      );

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: nameRef.current?.value,
          email: emailRef.current?.value,
          phone: phoneRef.current?.value,
          service: typeRef.current?.value,
          location: locRef.current?.value,
          message: msgRef.current?.value,
          attachments,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Something went wrong.");
      setSubmitted(true);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  if (submitted) {
    return (
      <div
        style={{
          background: "#fff",
          border: "1px solid #D9D8D2",
          padding: "clamp(24px,3.5vw,44px)",
          borderRadius: "2px",
          display: "flex",
          flexDirection: "column",
          gap: "16px",
        }}
      >
        <h2 className="display" style={{ margin: 0, fontSize: "36px", lineHeight: 1.05 }}>
          Request received
        </h2>
        <p style={{ margin: 0, color: "#4F5458", fontSize: "19px" }}>
          Thanks! We&apos;ll be in touch shortly to discuss your project.
        </p>
        <p style={{ margin: 0, color: "#4F5458" }}>
          Or call us directly at{" "}
          <a href="tel:+19057065175" style={{ fontWeight: 600, color: "#15181A" }}>
            (905) 706-5175
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form
      id="quote"
      onSubmit={handleSubmit}
      style={{
        background: "#fff",
        border: "1px solid #D9D8D2",
        padding: "clamp(24px,3.5vw,44px)",
        borderRadius: "2px",
        display: "flex",
        flexDirection: "column",
        gap: "20px",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: "6px", marginBottom: "4px" }}>
        <h2 className="display" style={{ margin: 0, fontSize: "36px", lineHeight: 1.05 }}>
          Request a Quote
        </h2>
        <p style={{ margin: 0, color: "#4F5458", fontSize: "16px" }}>
          Tell us about your project and we&apos;ll be in touch.
        </p>
      </div>
      <div className="field">
        <label htmlFor="q-name">Name</label>
        <input id="q-name" type="text" autoComplete="name" ref={nameRef} required />
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(min(200px,100%),1fr))",
          gap: "20px",
        }}
      >
        <div className="field">
          <label htmlFor="q-email">Email</label>
          <input id="q-email" type="email" autoComplete="email" ref={emailRef} required />
        </div>
        <div className="field">
          <label htmlFor="q-phone">Phone</label>
          <input id="q-phone" type="tel" autoComplete="tel" ref={phoneRef} />
        </div>
      </div>
      <div className="field">
        <label htmlFor="q-type">Service</label>
        <select id="q-type" ref={typeRef}>
          <option>Residential wood framing</option>
          <option>Custom home construction</option>
          <option>Excavation &amp; site preparation</option>
          <option>Foundation construction</option>
          <option>Not sure yet</option>
        </select>
      </div>
      <div className="field">
        <label htmlFor="q-loc">Project address or city</label>
        <input id="q-loc" type="text" autoComplete="address-level2" ref={locRef} />
      </div>
      <div className="field">
        <label htmlFor="q-msg">About your project</label>
        <textarea id="q-msg" ref={msgRef} />
      </div>
      <div className="field">
        <label htmlFor="q-files">Plans or photos (optional)</label>
        <div className="drop">
          <input id="q-files" type="file" multiple accept=".pdf,.jpg,.jpeg,.png,.dwg" onChange={handleFiles} style={{ display: "none" }} />
          {entries.length > 0 ? (
            <div style={{ display: "flex", flexDirection: "column", gap: "12px", width: "100%" }}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                {entries.map(({ file, preview }) => (
                  <div key={file.name} style={{ position: "relative", width: "80px" }}>
                    {preview ? (
                      <img src={preview} alt={file.name} style={{ width: "80px", height: "80px", objectFit: "cover", borderRadius: "2px", border: "1px solid #D9D8D2", display: "block" }} />
                    ) : (
                      <div style={{ width: "80px", height: "80px", background: "#ECEAE3", borderRadius: "2px", border: "1px solid #D9D8D2", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "11px", color: "#4F5458", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                        {file.name.split(".").pop()}
                      </div>
                    )}
                    <button
                      type="button"
                      onClick={() => removeEntry(file.name)}
                      aria-label={`Remove ${file.name}`}
                      style={{ position: "absolute", top: "-6px", right: "-6px", width: "18px", height: "18px", borderRadius: "50%", border: "none", background: "#15181A", color: "#fff", fontSize: "11px", lineHeight: 1, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", padding: 0 }}
                    >
                      ×
                    </button>
                    <span style={{ display: "block", marginTop: "4px", fontSize: "11px", color: "#4F5458", wordBreak: "break-all", textAlign: "center", lineHeight: 1.3 }}>{file.name}</span>
                  </div>
                ))}
              </div>
              <label htmlFor="q-files" style={{ alignSelf: "flex-start", fontSize: "13px", fontWeight: 600, color: "#9A5515", cursor: "pointer", borderBottom: "1px solid #9A5515", paddingBottom: "1px" }}>
                + Add more
              </label>
            </div>
          ) : (
            <label htmlFor="q-files" style={{ cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: "6px" }}>
              <span style={{ fontSize: "14px", color: "#4F5458" }}>Click to upload · PDF, DWG, JPG or PNG</span>
            </label>
          )}
        </div>
      </div>

      {error && (
        <p style={{ margin: 0, fontSize: "14px", color: "#c0392b" }}>{error}</p>
      )}

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: "16px 24px",
          paddingTop: "4px",
        }}
      >
        <button className="btn btn-primary" type="submit" disabled={loading} style={{ opacity: loading ? 0.7 : 1 }}>
          {loading ? "Sending…" : "Send request"}
        </button>
        <span style={{ fontSize: "14px", color: "#4F5458" }}>
          Prefer to talk? Call (905) 706-5175, or{" "}
          <a
            href="https://wa.me/19057065175"
            target="_blank"
            rel="noopener noreferrer"
            style={{ display: "inline-flex", alignItems: "center", gap: "5px", color: "#2d7a3a", fontWeight: 600 }}
          >
            <IoLogoWhatsapp size={17} />
            send a message on WhatsApp
          </a>
        </span>
      </div>
    </form>
  );
}

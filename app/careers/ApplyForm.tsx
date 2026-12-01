"use client";

import { useState, FormEvent, ChangeEvent } from "react";

export default function ApplyForm() {
  const [submitted, setSubmitted] = useState(false);
  const [resume, setResume] = useState<File | null>(null);

  function handleResume(e: ChangeEvent<HTMLInputElement>) {
    setResume(e.target.files?.[0] ?? null);
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div
        style={{
          background: "#F4F3EF",
          color: "#15181A",
          padding: "clamp(24px,3.5vw,40px)",
          borderRadius: "2px",
          display: "flex",
          flexDirection: "column",
          gap: "16px",
        }}
      >
        <h2 className="display" style={{ margin: 0, fontSize: "32px", lineHeight: 1.05 }}>
          Application received
        </h2>
        <p style={{ margin: 0, color: "#4F5458", fontSize: "19px" }}>
          Thanks for reaching out! We&apos;ll review your application and reply within 2–3 business
          days.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        background: "#F4F3EF",
        color: "#15181A",
        padding: "clamp(24px,3.5vw,40px)",
        borderRadius: "2px",
        display: "flex",
        flexDirection: "column",
        gap: "20px",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(min(200px,100%),1fr))",
          gap: "20px",
        }}
      >
        <div className="field">
          <label htmlFor="a-name">Name</label>
          <input id="a-name" type="text" autoComplete="name" />
        </div>
        <div className="field">
          <label htmlFor="a-phone">Phone</label>
          <input id="a-phone" type="tel" autoComplete="tel" />
        </div>
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(min(200px,100%),1fr))",
          gap: "20px",
        }}
      >
        <div className="field">
          <label htmlFor="a-email">Email</label>
          <input id="a-email" type="email" autoComplete="email" />
        </div>
        <div className="field">
          <label htmlFor="a-city">City</label>
          <input id="a-city" type="text" autoComplete="address-level2" />
        </div>
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(min(200px,100%),1fr))",
          gap: "20px",
        }}
      >
        <div className="field">
          <label htmlFor="a-role">Role</label>
          <select id="a-role">
            <option>Framer</option>
            <option>Laborer</option>
            <option>Apprentice Framer</option>
            <option>Other</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="a-years">Years framing</label>
          <input id="a-years" type="text" inputMode="numeric" />
        </div>
      </div>
      <div className="field">
        <label htmlFor="a-resume">Resume (optional)</label>
        <div className="drop">
          <input id="a-resume" type="file" accept=".pdf,.doc,.docx" onChange={handleResume} />
          {resume ? (
            <span style={{ fontSize: "14px", color: "#15181A", fontWeight: 500 }}>{resume.name}</span>
          ) : (
            <span style={{ fontSize: "14px", color: "#4F5458" }}>PDF or Word · up to 10 MB</span>
          )}
        </div>
      </div>
      <div className="field">
        <label htmlFor="a-note">Anything else</label>
        <textarea id="a-note" />
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "16px 24px" }}>
        <button className="btn btn-primary" type="submit">
          Send application
        </button>
      </div>
    </form>
  );
}

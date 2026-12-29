"use client";

import { useId, useState } from "react";
import CopyButton from "./CopyButton";
import { IconCheck } from "./Icons";

// Used inline in the contact section and inside the contact dialog.
export default function ContactForm({ email, onDone }) {
  const id = useId();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    honeypot: "",
  });
  const [status, setStatus] = useState("idle"); // idle, loading, success, fallback, error
  const [responseMsg, setResponseMsg] = useState("");
  const [draftData, setDraftData] = useState(null);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === "loading") return;

    setStatus("loading");
    setResponseMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setStatus("success");
        setResponseMsg(data.message);
        setFormData({ name: "", email: "", subject: "", message: "", honeypot: "" });
      } else if (data.configured === false) {
        setStatus("fallback");
        setResponseMsg(data.message);
        setDraftData({
          subject: data.draftSubject || formData.subject || "Senior Engineering Opportunity",
          body: data.draftBody || formData.message,
        });
      } else {
        setStatus("error");
        setResponseMsg(data.error || "An error occurred while dispatching your message.");
      }
    } catch (err) {
      console.error("Submission error:", err);
      setStatus("fallback");
      setResponseMsg("We couldn't reach the server, so send it from your own email app instead:");
      setDraftData({
        subject: formData.subject || "Senior Engineering Opportunity",
        body: `Hi Khuzemah,\n\n${formData.message}\n\nBest regards,\n${formData.name}\n${formData.email}`,
      });
    }
  };

  const calLink = process.env.NEXT_PUBLIC_CAL_LINK;

  return (
    <>
    {status === "success" ? (
      <div className="form-result" role="status">
        <IconCheck size={26} />
        <h4>Message sent</h4>
        <p>{responseMsg}</p>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => {
            setStatus("idle");
            onDone?.();
          }}
        >
          {onDone ? "Close" : "Send another"}
        </button>
      </div>
    ) : status === "fallback" ? (
      <div className="form-result" role="status">
        <h4>Your message is ready to send</h4>
        <p>{responseMsg}</p>
        <div className="btn-row">
          <a
            className="btn btn-primary"
            href={`mailto:${email}?subject=${encodeURIComponent(
              draftData?.subject || ""
            )}&body=${encodeURIComponent(draftData?.body || "")}`}
            target="_blank"
            rel="noreferrer"
          >
            Open in mail app
          </a>
          <CopyButton
            text={draftData?.body || formData.message}
            label="message draft"
            idleText="Copy draft"
            className="btn btn-outline"
          />
        </div>
        <button
          type="button"
          className="btn btn-quiet"
          onClick={() => setStatus("idle")}
        >
          Back to form
        </button>
      </div>
    ) : (
      <form className="contact-form" onSubmit={handleSubmit}>
        {/* Anti-spam honeypot */}
        <input
          type="text"
          name="honeypot"
          value={formData.honeypot}
          onChange={handleChange}
          className="visually-hidden"
          aria-hidden="true"
          tabIndex={-1}
          autoComplete="off"
        />

        <div className="form-row">
          <div className="form-group">
            <label htmlFor={`${id}-name`}>Your name <span aria-hidden="true">*</span></label>
            <input
              id={`${id}-name`}
              type="text"
              name="name"
              autoComplete="name"
              required
              placeholder="Alex Vance"
              value={formData.name}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor={`${id}-email`}>Work email <span aria-hidden="true">*</span></label>
            <input
              id={`${id}-email`}
              type="email"
              name="email"
              autoComplete="email"
              required
              placeholder="alex@company.com"
              value={formData.email}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor={`${id}-subject`}>Role / subject</label>
          <input
            id={`${id}-subject`}
            type="text"
            name="subject"
            placeholder="Senior Full Stack Engineer — Company"
            value={formData.subject}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor={`${id}-message`}>Message <span aria-hidden="true">*</span></label>
          <textarea
            id={`${id}-message`}
            name="message"
            rows="4"
            required
            placeholder="A line or two about the role, team and next steps…"
            value={formData.message}
            onChange={handleChange}
          />
        </div>

        {status === "error" && (
          <div className="form-error" role="alert">{responseMsg}</div>
        )}

        <div className="btn-row">
          <button
            type="submit"
            className="btn btn-primary"
            disabled={status === "loading"}
          >
            {status === "loading" ? "Sending…" : "Send message"}
          </button>

          {calLink && (
            <a
              href={calLink}
              target="_blank"
              rel="noreferrer"
              className="btn btn-quiet"
            >
              Book a 15-min call
            </a>
          )}
        </div>
      </form>
    )}
    </>
  );
}

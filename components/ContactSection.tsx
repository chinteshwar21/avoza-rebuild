"use client";

import { useEffect, useState, type FormEvent } from "react";
import { CONTENT } from "../data/content";
import { Section } from "./Section";

export default function ContactSection() {
  const { contact } = CONTENT;
  const [selectedServices, setSelectedServices] = useState<string[]>([
    contact.serviceChips[1] ?? contact.serviceChips[0],
  ]);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const onService = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail;
      if (detail && contact.serviceChips.includes(detail)) {
        setSelectedServices((prev) =>
          prev.includes(detail) ? prev : [...prev, detail]
        );
      }
    };
    window.addEventListener("avoza:service", onService);
    return () => window.removeEventListener("avoza:service", onService);
  }, [contact.serviceChips]);

  const toggleChip = (chip: string) => {
    setSelectedServices((prev) =>
      prev.includes(chip) ? prev.filter((item) => item !== chip) : [...prev, chip]
    );
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);
    setError("");
    const formData = new FormData(e.currentTarget);
    const payload = {
      name: String(formData.get("name") || ""),
      email: String(formData.get("email") || ""),
      services: selectedServices,
      service_other: String(formData.get("service_other") || ""),
      message: String(formData.get("message") || ""),
      website: String(formData.get("website") || ""),
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !json.ok) {
        throw new Error(json.error || "Send failed.");
      }
      setSent(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setSending(false);
    }
  };

  return (
    <Section
      surface="closing"
      id="contact"
      className="section-pad"
      aria-labelledby="heading-contact"
    >
      <div className="wrap">
        <header className="sec-head">
          <div>
            <p className="sec-kicker mono">
              <span className="sec-dot" aria-hidden="true" />
              <span>{contact.sectionLabel}</span>
            </p>
            <h2 id="heading-contact" className="sec-title">
              {contact.sectionTitle}
            </h2>
          </div>
        </header>

        <div className="contact-grid">
          <div>
            <p className="display contact-headline">
              {contact.headlinePrefix}
              <span className="contact-headline-accent">
                {contact.headlineAccent}
              </span>
              {contact.headlineSuffix}
            </p>

            <div className="contact-rows mono">
              {contact.rows.map((row) => (
                <div key={row.label} className="contact-row">
                  <span className="contact-row-label">{row.label}</span>
                  {row.href ? (
                    row.external ? (
                      <a
                        href={row.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {row.value}
                      </a>
                    ) : (
                      <a href={row.href}>{row.value}</a>
                    )
                  ) : (
                    <span>{row.value}</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div>
            {sent ? (
              <div className="form-done">
                <p className="display sec-title">{contact.formLabels.doneHeading}</p>
                <p className="mono">{contact.formLabels.doneSub}</p>
                <button
                  type="button"
                  className="btn btn-paper"
                  style={{ width: "fit-content" }}
                  onClick={() => setSent(false)}
                >
                  {contact.formLabels.doneReset}
                </button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  className="hp-field"
                  aria-hidden="true"
                />

                <label className="contact-field">
                  <span className="mono">{contact.formLabels.nameLabel}</span>
                  <input
                    required
                    type="text"
                    name="name"
                    autoComplete="name"
                    placeholder={contact.formLabels.namePlaceholder}
                    className="contact-input"
                  />
                </label>

                <label className="contact-field">
                  <span className="mono">{contact.formLabels.emailLabel}</span>
                  <input
                    required
                    type="email"
                    name="email"
                    autoComplete="email"
                    placeholder={contact.formLabels.emailPlaceholder}
                    className="contact-input"
                  />
                </label>

                <div className="contact-field">
                  <span className="mono">
                    {contact.formLabels.servicesLabel}{" "}
                    <span>{contact.formLabels.servicesHint}</span>
                  </span>
                  <div
                    className="chips-wrap"
                    role="group"
                    aria-label={contact.formLabels.servicesLabel}
                  >
                    {contact.serviceChips.map((chip) => {
                      const active = selectedServices.includes(chip);
                      return (
                        <button
                          key={chip}
                          type="button"
                          role="checkbox"
                          aria-checked={active}
                          className={`chip ${active ? "is-on" : ""}`}
                          onClick={() => toggleChip(chip)}
                        >
                          {chip}
                        </button>
                      );
                    })}
                  </div>
                  <input
                    type="text"
                    name="service_other"
                    placeholder={contact.formLabels.serviceOtherPlaceholder}
                    aria-label={contact.formLabels.serviceOtherPlaceholder}
                    className="contact-input"
                  />
                </div>

                <label className="contact-field">
                  <span className="mono">{contact.formLabels.messageLabel}</span>
                  <textarea
                    required
                    name="message"
                    rows={4}
                    placeholder={contact.formLabels.messagePlaceholder}
                    className="contact-textarea"
                  />
                </label>

                <button type="submit" className="btn btn-paper" disabled={sending}>
                  {sending ? (
                    contact.formLabels.submitSending
                  ) : (
                    <>
                      {contact.formLabels.submitIdle}{" "}
                      <span aria-hidden="true">↗</span>
                    </>
                  )}
                </button>

                {error && (
                  <p role="alert" className="mono form-error">
                    {error}
                  </p>
                )}

                <p className="mono">{contact.formLabels.formNote}</p>
              </form>
            )}
          </div>
        </div>
      </div>
    </Section>
  );
}

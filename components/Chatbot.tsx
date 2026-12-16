"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { CONTENT } from "../data/content";
import { getAssistantResponse } from "../lib/chatbotEngine";

interface ChatMessage {
  id: number;
  sender: "user" | "assistant";
  text: string;
  stepBadge?: string;
  suggestions?: readonly string[];
  showServiceSelector?: boolean;
}

type OnboardingStep = null | "name" | "email" | "phone" | "services" | "details" | "submitting";

export default function Chatbot() {
  const { chatbot, contact, site } = CONTENT;
  const [isOpen, setIsOpen] = useState(false);
  const [view, setView] = useState<"home" | "chat">("home");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [step, setStep] = useState<OnboardingStep>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    services: [] as string[],
  });
  const [pickedServices, setPickedServices] = useState<string[]>([
    contact.serviceChips[0],
  ]);

  const cardRef = useRef<HTMLDivElement>(null);
  const streamRef = useRef<HTMLDivElement>(null);
  const msgIdRef = useRef(1);

  const nextId = () => {
    msgIdRef.current += 1;
    return msgIdRef.current;
  };

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    const onPointerDown = (e: PointerEvent) => {
      if (cardRef.current && !cardRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [isOpen]);

  useEffect(() => {
    if (view === "chat" && streamRef.current) {
      streamRef.current.scrollTop = streamRef.current.scrollHeight;
    }
  }, [messages, view]);

  const startOnboarding = () => {
    setView("chat");
    setStep("name");
    setFormData({ name: "", email: "", phone: "", services: [] });
    setPickedServices([contact.serviceChips[0]]);
    setMessages((prev) => [
      ...prev,
      {
        id: nextId(),
        sender: "assistant",
        stepBadge: "STEP 1 OF 5 · YOUR NAME",
        text: "Tell us a few quick details so our team can respond within 24 hours.\n\nFirst, what is your full name?",
      },
    ]);
  };

  const handleSelectCard = (key: "brand" | "web" | "social" | "custom") => {
    const card = chatbot.initialOptions.find((c) => c.key === key);
    if (!card) return;
    setView("chat");
    setStep(null);
    setMessages([
      { id: nextId(), sender: "user", text: card.title },
      {
        id: nextId(),
        sender: "assistant",
        text: card.reply,
        suggestions: card.suggestions,
      },
    ]);
  };

  const handleConfirmServices = () => {
    if (!pickedServices.length) return;
    const list = [...pickedServices];
    setFormData((prev) => ({ ...prev, services: list }));
    setStep("details");
    setMessages((prev) => [
      ...prev,
      { id: nextId(), sender: "user", text: `Services: ${list.join(", ")}` },
      {
        id: nextId(),
        sender: "assistant",
        stepBadge: "STEP 5 OF 5 · PROJECT DETAILS",
        text: `Selected: ${list.join(", ")}.\n\nTell us about your project goals and requirements:`,
      },
    ]);
  };

  const handleSend = async (overrideText?: string) => {
    const text = (overrideText ?? inputValue).trim();
    if (!text) return;
    setInputValue("");

    if (text === "Back to overview") {
      setView("home");
      setStep(null);
      return;
    }

    if (view !== "chat") setView("chat");
    setMessages((prev) => [...prev, { id: nextId(), sender: "user", text }]);

    if (step === "name") {
      setFormData((prev) => ({ ...prev, name: text }));
      setStep("email");
      setMessages((prev) => [
        ...prev,
        {
          id: nextId(),
          sender: "assistant",
          stepBadge: "STEP 2 OF 5 · EMAIL ADDRESS",
          text: `Thanks, ${text}. What is the best email address for us to reach you?`,
        },
      ]);
      return;
    }

    if (step === "email") {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text)) {
        setMessages((prev) => [
          ...prev,
          {
            id: nextId(),
            sender: "assistant",
            text: "Please enter a valid email address (e.g. you@company.com):",
          },
        ]);
        return;
      }
      setFormData((prev) => ({ ...prev, email: text }));
      setStep("phone");
      setMessages((prev) => [
        ...prev,
        {
          id: nextId(),
          sender: "assistant",
          stepBadge: "STEP 3 OF 5 · PHONE NUMBER",
          text: "Got it. What is your phone or WhatsApp number?",
        },
      ]);
      return;
    }

    if (step === "phone") {
      setFormData((prev) => ({ ...prev, phone: text }));
      setStep("services");
      setMessages((prev) => [
        ...prev,
        {
          id: nextId(),
          sender: "assistant",
          stepBadge: "STEP 4 OF 5 · SERVICES NEEDED",
          text: "Select the services your project needs:",
          showServiceSelector: true,
        },
      ]);
      return;
    }

    if (step === "details") {
      setStep("submitting");
      const payload = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        services: formData.services,
        message: text,
        website: "",
      };

      try {
        const res = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const json = (await res.json()) as { ok?: boolean; error?: string };
        setStep(null);
        if (!res.ok || !json.ok) {
          setMessages((prev) => [
            ...prev,
            {
              id: nextId(),
              sender: "assistant",
              text: `${json.error || "Could not submit brief."} You can reach us directly at ${site.email} or WhatsApp (${site.phone}).`,
              suggestions: ["Direct message on WhatsApp", "Back to overview"],
            },
          ]);
          return;
        }
        setMessages((prev) => [
          ...prev,
          {
            id: nextId(),
            sender: "assistant",
            text: `Brief received. We'll reply within 24 hours at ${payload.email}.`,
            suggestions: ["Back to overview"],
          },
        ]);
      } catch {
        setStep(null);
        setMessages((prev) => [
          ...prev,
          {
            id: nextId(),
            sender: "assistant",
            text: `Delivery failed. Please email ${site.email} or message ${site.phone} on WhatsApp.`,
            suggestions: ["Direct message on WhatsApp", "Back to overview"],
          },
        ]);
      }
      return;
    }

    const res = getAssistantResponse(text);
    if (res.action?.type === "start_onboarding") {
      startOnboarding();
      return;
    }
    setMessages((prev) => [
      ...prev,
      {
        id: nextId(),
        sender: "assistant",
        text: res.text,
        suggestions: res.suggestions,
      },
    ]);
  };

  const onInputKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      void handleSend();
    }
  };

  return (
    <div className="cb-root">
      {!isOpen ? (
        <button
          type="button"
          className="cb-launcher"
          onClick={() => setIsOpen(true)}
          aria-label={chatbot.ui.launcherLabel}
        >
          <Image
            src={site.assets.logoMarkInk}
            alt=""
            width={24}
            height={17}
            aria-hidden="true"
          />
          <span className="mono">{chatbot.ui.launcherLabel}</span>
          <span className="sec-dot" aria-hidden="true" />
        </button>
      ) : (
        <div
          ref={cardRef}
          className="cb-card surface-paper"
          role="dialog"
          aria-modal="true"
          aria-label={chatbot.ui.headerTitle}
        >
          <div className="cb-header surface-night">
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              {view === "chat" && (
                <button
                  type="button"
                  className="cb-icon-btn mono"
                  aria-label="Back to overview"
                  onClick={() => {
                    setView("home");
                    setStep(null);
                  }}
                >
                  ←
                </button>
              )}
              <Image
                src={site.assets.logoMarkDarkBg}
                alt={site.name}
                width={26}
                height={18}
              />
              <div>
                <p className="mono" style={{ fontSize: "0.7rem" }}>
                  {chatbot.ui.headerTitle}
                </p>
                <p className="mono" style={{ fontSize: "0.62rem", color: "var(--muted-night)" }}>
                  {chatbot.ui.statusLabel}
                </p>
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <a
                href={site.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cb-icon-btn mono"
                aria-label={chatbot.ui.whatsappBannerLabel}
              >
                WA ↗
              </a>
              <button
                type="button"
                className="cb-icon-btn mono"
                aria-label="Close assistant"
                onClick={() => setIsOpen(false)}
              >
                ✕
              </button>
            </div>
          </div>

          {view === "home" ? (
            <div className="cb-body">
              <p className="mono">{chatbot.ui.eyebrow}</p>
              <h2 className="display cb-headline">
                {chatbot.ui.headlineLine1} <span>{chatbot.ui.headlineBlood}</span>{" "}
                {chatbot.ui.headlineLine2End}
              </h2>
              <p style={{ color: "var(--muted-paper)", fontSize: "0.9rem" }}>
                {chatbot.ui.subtext}
              </p>

              <div className="cb-options">
                {chatbot.initialOptions.map((card) => (
                  <button
                    key={card.key}
                    type="button"
                    className="cb-option"
                    onClick={() => handleSelectCard(card.key)}
                  >
                    <span>{card.title}</span>
                    <span aria-hidden="true">→</span>
                  </button>
                ))}
              </div>

              <div className="cb-input-row">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={onInputKey}
                  placeholder={chatbot.ui.initialInputPlaceholder}
                  aria-label={chatbot.ui.initialInputPlaceholder}
                  className="cb-input"
                />
                <button
                  type="button"
                  className="btn cb-send"
                  disabled={!inputValue.trim()}
                  onClick={() => void handleSend()}
                >
                  →
                </button>
              </div>

              <a
                href={site.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cb-wa-bar mono"
              >
                <span>{chatbot.ui.whatsappBannerLabel}</span>
                <span aria-hidden="true">↗</span>
              </a>

              <p className="mono" style={{ fontSize: "0.65rem", color: "var(--muted-paper)" }}>
                {chatbot.ui.followUpTagline}
              </p>
            </div>
          ) : (
            <div className="cb-chat">
              <div ref={streamRef} className="cb-stream">
                {messages.map((m, idx) => (
                  <div
                    key={m.id}
                    className={`cb-msg ${m.sender === "user" ? "cb-msg-user" : "cb-msg-asst"}`}
                  >
                    {m.stepBadge && (
                      <span className="mono work-badge" style={{ marginBottom: "8px" }}>
                        {m.stepBadge}
                      </span>
                    )}
                    <div style={{ display: "grid", gap: "8px" }}>
                      {m.text.split("\n\n").map((para, pIdx) => (
                        <p key={pIdx} style={{ whiteSpace: "pre-line", fontSize: "0.88rem" }}>
                          {para}
                        </p>
                      ))}
                    </div>

                    {m.showServiceSelector &&
                      step === "services" &&
                      idx === messages.length - 1 && (
                        <div style={{ marginTop: "12px", display: "grid", gap: "10px" }}>
                          <div className="chips-wrap">
                            {contact.serviceChips.map((chip) => {
                              const on = pickedServices.includes(chip);
                              return (
                                <button
                                  key={chip}
                                  type="button"
                                  className="chip"
                                  aria-pressed={on}
                                  style={{
                                    borderColor: on ? "var(--crimson)" : "var(--line-paper)",
                                    background: on ? "var(--crimson)" : "var(--white)",
                                    color: on ? "var(--white)" : "var(--ink)",
                                  }}
                                  onClick={() =>
                                    setPickedServices((prev) =>
                                      prev.includes(chip)
                                        ? prev.filter((x) => x !== chip)
                                        : [...prev, chip]
                                    )
                                  }
                                >
                                  {chip}
                                </button>
                              );
                            })}
                          </div>
                          <button
                            type="button"
                            className="btn"
                            disabled={!pickedServices.length}
                            onClick={handleConfirmServices}
                          >
                            Confirm ({pickedServices.length}) →
                          </button>
                        </div>
                      )}

                    {m.suggestions && m.suggestions.length > 0 && (
                      <div className="chips-wrap" style={{ marginTop: "12px" }}>
                        {m.suggestions.map((sug) => (
                          <button
                            key={sug}
                            type="button"
                            className="chip"
                            style={{
                              borderColor: "var(--line-paper)",
                              background: "var(--paper)",
                              color: "var(--ink)",
                            }}
                            onClick={() => {
                              if (sug === "Direct message on WhatsApp") {
                                window.open(site.whatsappUrl, "_blank", "noopener,noreferrer");
                              } else {
                                void handleSend(sug);
                              }
                            }}
                          >
                            {sug}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="cb-input-row" style={{ padding: "12px", borderTop: "1px solid var(--line-paper)" }}>
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={onInputKey}
                  placeholder={chatbot.ui.initialInputPlaceholder}
                  aria-label="Message AVOZA Assistant"
                  className="cb-input"
                />
                <button
                  type="button"
                  className="btn cb-send"
                  disabled={!inputValue.trim()}
                  onClick={() => void handleSend()}
                >
                  →
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

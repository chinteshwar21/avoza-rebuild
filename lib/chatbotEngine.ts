import { CONTENT } from "../data/content";

export interface AssistantReply {
  text: string;
  suggestions: readonly string[];
  action?: { type: "start_onboarding" };
}

export function getAssistantResponse(query: string): AssistantReply {
  const q = String(query || "").trim().toLowerCase();
  const { chatbot } = CONTENT;

  if (chatbot.approachKeywords.some((kw) => q.includes(kw))) {
    return {
      action: { type: "start_onboarding" },
      text: chatbot.intentReplies.fallback.text,
      suggestions: [],
    };
  }

  if (
    q.includes("whatsapp") ||
    q.includes("phone") ||
    q.includes("number") ||
    q.includes("call") ||
    q.includes("8275099243")
  ) {
    return chatbot.intentReplies.whatsappDirect;
  }

  const exactQa = chatbot.hierarchyQa.find((item) => item.key === q);
  if (exactQa) {
    return { text: exactQa.text, suggestions: exactQa.suggestions };
  }

  const partialQa = chatbot.hierarchyQa.find(
    (item) => q.includes(item.key) || item.key.includes(q)
  );
  if (partialQa) {
    return { text: partialQa.text, suggestions: partialQa.suggestions };
  }

  const findCard = (key: "brand" | "web" | "social" | "custom") =>
    chatbot.initialOptions.find((c) => c.key === key);

  if (
    q.includes("brand") ||
    q.includes("logo") ||
    q.includes("identity") ||
    q.includes("google ads") ||
    q.includes("performance")
  ) {
    const card = findCard("brand");
    if (card) return { text: card.reply, suggestions: card.suggestions };
  }

  if (
    q.includes("web") ||
    q.includes("site") ||
    q.includes("next") ||
    q.includes("seo")
  ) {
    const card = findCard("web");
    if (card) return { text: card.reply, suggestions: card.suggestions };
  }

  if (
    q.includes("social") ||
    q.includes("content") ||
    q.includes("reel") ||
    q.includes("shoot") ||
    q.includes("retainer")
  ) {
    const card = findCard("social");
    if (card) return { text: card.reply, suggestions: card.suggestions };
  }

  if (q.includes("custom") || q.includes("project") || q.includes("discuss")) {
    const card = findCard("custom");
    if (card) return { text: card.reply, suggestions: card.suggestions };
  }

  if (
    q.includes("cost") ||
    q.includes("price") ||
    q.includes("pricing") ||
    q.includes("budget") ||
    q.includes("fee")
  ) {
    return chatbot.intentReplies.pricing;
  }

  if (
    q.includes("timeline") ||
    q.includes("how long") ||
    q.includes("turnaround") ||
    q.includes("duration")
  ) {
    return chatbot.intentReplies.timeline;
  }

  if (
    q.includes("team") ||
    q.includes("founder") ||
    q.includes("who are you") ||
    q.includes("kshitij") ||
    q.includes("tushar") ||
    q.includes("chinteshwar")
  ) {
    return chatbot.intentReplies.team;
  }

  if (
    q.startsWith("hi") ||
    q.startsWith("hello") ||
    q.startsWith("hey") ||
    q === "good morning" ||
    q === "good evening"
  ) {
    return chatbot.intentReplies.greeting;
  }

  return chatbot.intentReplies.fallback;
}

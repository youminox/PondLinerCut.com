"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CHAT_ENDPOINT, OPEN_CHAT_EVENT } from "@/lib/chat-constants";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

const DEFAULT_WELCOME =
  "Hi! Share your pond's max length, width, max depth, and edge overlap (or finished excavation contour measurements) and I'll calculate your exact liner cut, lowest-waste commercial roll size, and underlayment match.";

const INITIAL_SUGGESTIONS = [
  "What liner size covers a 10×12×3 ft koi pond with 1.5 ft overlap?",
  "45-mil EPDM vs 24-mil RPE: which is better for rocky soil?",
  "How do I verify liner dimensions on a finished excavation?",
];

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "assistant", content: DEFAULT_WELCOME },
  ]);
  const [suggestions, setSuggestions] = useState<string[]>(INITIAL_SUGGESTIONS);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [visitorId, setVisitorId] = useState<string>("plc-visitor");
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    try {
      let vid = localStorage.getItem("plc_visitor_id");
      if (!vid) {
        vid = `plc-${Math.random().toString(36).slice(2, 10)}`;
        localStorage.setItem("plc_visitor_id", vid);
      }
      setVisitorId(vid);
    } catch {
      // ignore storage errors
    }

    fetch(CHAT_ENDPOINT)
      .then((r) => r.json())
      .then((d) => {
        if (d?.ok && d?.config?.welcome_message) {
          setMessages([{ role: "assistant", content: d.config.welcome_message }]);
        }
      })
      .catch(() => {});

    const onOpenEvent = (ev: Event) => {
      const custom = ev as CustomEvent<{ prompt?: string }>;
      setOpen(true);
      if (custom?.detail?.prompt) {
        setInput(custom.detail.prompt);
      }
    };
    window.addEventListener(OPEN_CHAT_EVENT, onOpenEvent);
    return () => window.removeEventListener(OPEN_CHAT_EVENT, onOpenEvent);
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  async function sendMessage(text: string) {
    const clean = text.trim();
    if (!clean || loading) return;

    setMessages((prev) => [...prev, { role: "user", content: clean }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "chat",
          visitor_id: visitorId,
          session_id: sessionId,
          page_url:
            typeof window !== "undefined"
              ? window.location.href
              : "https://pondlinercut.com/",
          message: clean,
        }),
      });
      const data = await res.json();
      if (data?.session_id) setSessionId(data.session_id);
      if (Array.isArray(data?.suggested_options) && data.suggested_options.length > 0) {
        setSuggestions(data.suggested_options);
      }
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            data?.reply ||
            data?.error ||
            "Try entering your pond length, width, max depth, and overlap into our Pond Liner Calculator at the top of the page.",
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Connection hiccup—please try again in a moment or run your dimensions in our Pond Liner Calculator at the top of the page.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    sendMessage(input);
  }

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open && (
        <div
          className="mb-3 flex h-[480px] w-[360px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-[#cbd5e1] bg-white shadow-2xl"
          role="dialog"
          aria-label="Pond Liner Sizing AI Assistant"
        >
          <div className="flex items-center justify-between bg-[#071720] px-4 py-3 text-white">
            <div>
              <p className="font-display text-sm font-bold">Pond Liner Cut AI</p>
              <p className="text-[11px] text-[#34d399]">
                Roll Waste, EPDM &amp; Excavation Advisor · Online
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="rounded-lg px-2 py-1 text-xs text-slate-300 hover:bg-white/10 hover:text-white"
            >
              ✕
            </button>
          </div>

          <div
            className="flex-1 space-y-3 overflow-y-auto bg-[#f6f8f7] p-3.5 text-xs leading-relaxed"
            data-lenis-prevent
          >
            {messages.map((m, i) => (
              <div
                key={i}
                className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 whitespace-pre-line ${
                    m.role === "user"
                      ? "bg-[#0d9488] text-white"
                      : "border border-[#d4dfe4] bg-white text-[#0f1f28] shadow-xs"
                  }`}
                >
                  {m.content}
                </div>
              </div>
            ))}
            {loading && (
              <div className="text-[11px] font-medium text-[#64748b]">
                Calculating liner cut &amp; roll waste...
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {suggestions.length > 0 && (
            <div className="flex flex-wrap gap-1.5 border-t border-[#e2e8f0] bg-white px-3 py-2">
              {suggestions.slice(0, 2).map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => sendMessage(q)}
                  className="rounded-full border border-[#cbd5e1] bg-[#f8fafc] px-2.5 py-1 text-[10px] font-semibold text-[#0f1f28] hover:border-[#0d9488] hover:text-[#0d9488]"
                >
                  {q}
                </button>
              ))}
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="flex gap-2 border-t border-[#e2e8f0] bg-white p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Pond L × W × Depth (e.g., 10×12×3 ft)..."
              className="flex-1 rounded-xl border border-[#cbd5e1] bg-[#f8fafc] px-3 py-2 text-xs text-[#0f1f28] outline-none focus:border-[#0d9488]"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="rounded-xl bg-[#071720] px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-[#0d9488] disabled:opacity-50"
            >
              Send
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        data-magnetic
        className="flex items-center gap-2 rounded-full bg-[#071720] px-4 py-3 font-display text-xs font-bold text-white shadow-xl ring-2 ring-[#10b981]/60 transition-transform hover:scale-105"
      >
        <span className="h-2.5 w-2.5 rounded-full bg-[#10b981]" />
        <span>{open ? "Close Liner Chat" : "Ask Pond Liner AI"}</span>
      </button>
    </div>
  );
}

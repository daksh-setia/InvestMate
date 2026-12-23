import React, { useState, useRef, useEffect } from "react";
import {
  MessageCircle,
  Send,
  X,
  Volume2,
  RotateCcw,
  Sparkles,
  ArrowRight,
  Bot
} from "lucide-react";
import { api } from "../services/api.js";

const categoryToneMap = {
  Farmer: "green",
  Agriculture: "green",
  Housing: "orange",
  Health: "red",
  Pension: "purple",
  Education: "blue",
  Employment: "teal",
  "Social Welfare": "purple"
};

export default function ChatBox({
  lang,
  t,
  onSpeak,
  onSelectScheme,
  displaySchemes = [],
  open: controlledOpen,
  onToggle
}) {
  const [internalOpen, setInternalOpen] = useState(false);
  const isControlled = typeof controlledOpen === "boolean";
  const open = isControlled ? controlledOpen : internalOpen;
  const setOpen = (valOrUpdater) => {
    const next = typeof valOrUpdater === "function" ? valOrUpdater(open) : valOrUpdater;
    if (isControlled && onToggle) {
      onToggle(next);
    } else {
      setInternalOpen(next);
    }
  };
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [messages, setMessages] = useState([]);
  const [contextSchemeId, setContextSchemeId] = useState("");
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const chatT = t.chat;

  // Keep initial welcome message synced with language if no user conversation yet
  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 0 || (prev.length === 1 && prev[0].isWelcome)) {
        return [
          {
            id: "welcome",
            role: "bot",
            isWelcome: true,
            text: chatT.welcome,
            suggestions: chatT.quickQuestions
          }
        ];
      }
      return prev;
    });
  }, [lang, chatT.welcome, chatT.quickQuestions]);

  // Auto-scroll to latest message
  useEffect(() => {
    if (open) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, sending, open]);

  // Focus input when opened
  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 120);
    }
  }, [open]);

  function buildLocalFallbackReply(queryText) {
    const q = queryText.toLowerCase();
    const matched = displaySchemes.filter((s) => {
      const hiText = s.translations?.hi ? `${s.translations.hi.name} ${s.translations.hi.shortDescription}` : "";
      return `${s.t} ${s.c} ${s.d} ${hiText}`.toLowerCase().includes(q);
    });

    if (matched.length > 0) {
      const top = matched.slice(0, 2);
      return {
        reply: top
          .map((s) => {
            const loc = lang === "hi" && s.translations?.hi ? s.translations.hi : null;
            const title = loc?.name || s.t;
            const desc = loc?.shortDescription || s.d;
            const ec = loc?.eligibilityCriteria || s.eligibilityCriteria || {};
            const income = ec.incomeLimit ? `\n• ${ec.incomeLimit}` : "";
            return `${title}: ${desc}${income}`;
          })
          .join("\n\n"),
        matchedSchemes: top.map((s) => s.raw || s),
        suggestions: chatT.quickQuestions
      };
    }

    return {
      reply:
        lang === "hi"
          ? "आप किसी भी योजना की पात्रता, आय सीमा, कार्य क्षेत्र, दस्तावेज़ या सुरक्षित बचत (FD/PPF) के बारे में पूछ सकते हैं।"
          : "You can ask about scheme eligibility, income limits, work sectors, required documents, or safe savings (FD/PPF).",
      matchedSchemes: [],
      suggestions: chatT.quickQuestions
    };
  }

  async function sendMessage(textOverride) {
    const text = (typeof textOverride === "string" ? textOverride : input).trim();
    if (!text || sending) return;

    const userMsg = {
      id: `user-${Date.now()}`,
      role: "user",
      text
    };

    setMessages((prev) => [...prev, userMsg]);
    if (typeof textOverride !== "string") setInput("");
    setSending(true);

    try {
      const res = await api.chat.send(text, lang, contextSchemeId);
      const data = res?.data;
      if (data?.reply) {
        if (typeof data.contextSchemeId === "string") {
          setContextSchemeId(data.contextSchemeId);
        }
        setMessages((prev) => [
          ...prev,
          {
            id: `bot-${Date.now()}`,
            role: "bot",
            text: data.reply,
            matchedSchemes: data.matchedSchemes || [],
            suggestions: data.suggestions || []
          }
        ]);
      } else {
        throw new Error("Empty chat response");
      }
    } catch {
      const fallback = buildLocalFallbackReply(text);
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-${Date.now()}`,
          role: "bot",
          text: fallback.reply,
          matchedSchemes: fallback.matchedSchemes,
          suggestions: fallback.suggestions
        }
      ]);
    } finally {
      setSending(false);
    }
  }

  function handleReset() {
    setContextSchemeId("");
    setMessages([
      {
        id: "welcome",
        role: "bot",
        isWelcome: true,
        text: chatT.welcome,
        suggestions: chatT.quickQuestions
      }
    ]);
  }

  function getSchemeButtonLabel(schemeMeta) {
    if (lang === "hi" && schemeMeta.translations?.hi?.name) {
      return schemeMeta.translations.hi.name;
    }
    return schemeMeta.name || schemeMeta.t;
  }

  function handleOpenSchemeFromChat(schemeMeta) {
    const existing = displaySchemes.find(
      (s) => s._id === schemeMeta._id || s.raw?.name === schemeMeta.name || s.t === schemeMeta.name
    );

    if (existing) {
      onSelectScheme(existing);
      return;
    }

    onSelectScheme({
      _id: schemeMeta._id,
      id: schemeMeta._id,
      t: schemeMeta.name,
      c: schemeMeta.categoryName || "General",
      cLabel: schemeMeta.categoryName,
      d: schemeMeta.shortDescription,
      tone: categoryToneMap[schemeMeta.categoryName] || "green",
      info: schemeMeta.benefits || [],
      eligibilityCriteria: schemeMeta.eligibilityCriteria || {},
      applicationProcedure: schemeMeta.applicationProcedure || {},
      finePrint: schemeMeta.finePrint || {},
      officialPortalUrl: schemeMeta.officialPortalUrl,
      translations: schemeMeta.translations || {},
      raw: schemeMeta,
      isVerified: true
    });
  }

  return (
    <div className="chat-root">
      {open && (
        <section
          className="chat-window"
          role="dialog"
          aria-label={chatT.title}
        >
          {/* Chat Header */}
          <header className="chat-header">
            <div className="chat-header-info">
              <div className="chat-avatar">
                <Bot size={18} />
              </div>
              <div>
                <div className="chat-title">{chatT.title}</div>
                <div className="chat-subtitle">{chatT.subtitle}</div>
              </div>
            </div>
            <div className="chat-header-actions">
              <button
                type="button"
                className="chat-icon-btn"
                onClick={handleReset}
                title={chatT.clear}
                aria-label={chatT.clear}
              >
                <RotateCcw size={15} />
              </button>
              <button
                type="button"
                className="chat-icon-btn"
                onClick={() => setOpen(false)}
                title="Close"
                aria-label="Close chat"
              >
                <X size={17} />
              </button>
            </div>
          </header>

          {/* Chat Messages */}
          <div className="chat-messages">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`chat-bubble-row ${msg.role === "user" ? "user" : "bot"}`}
              >
                <div className={`chat-bubble ${msg.role}`}>
                  <div className="chat-text">{msg.text}</div>

                  {/* Matched Scheme Quick Links */}
                  {msg.matchedSchemes && msg.matchedSchemes.length > 0 && (
                    <div className="chat-scheme-links">
                      {msg.matchedSchemes.map((s) => (
                        <button
                          key={s._id || s.name || s.t}
                          type="button"
                          className="chat-scheme-btn"
                          onClick={() => handleOpenSchemeFromChat(s)}
                        >
                          <span>{getSchemeButtonLabel(s)}</span>
                          <ArrowRight size={13} />
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Voice Listen & Suggestions for Bot messages */}
                  {msg.role === "bot" && (
                    <div className="chat-bot-actions">
                      <button
                        type="button"
                        className="chat-listen-btn"
                        onClick={() => onSpeak(msg.text)}
                      >
                        <Volume2 size={13} />
                        <span>{chatT.listen}</span>
                      </button>
                    </div>
                  )}

                  {msg.suggestions && msg.suggestions.length > 0 && (
                    <div className="chat-suggestions">
                      {msg.suggestions.map((q) => (
                        <button
                          key={q}
                          type="button"
                          className="chat-chip"
                          onClick={() => sendMessage(q)}
                          disabled={sending}
                        >
                          <Sparkles size={11} />
                          <span>{q}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {sending && (
              <div className="chat-bubble-row bot">
                <div className="chat-bubble bot chat-typing">
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Disclaimer Bar */}
          <div className="chat-disclaimer">{chatT.disclaimer}</div>

          {/* Input Bar */}
          <form
            className="chat-input-bar"
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
          >
            <input
              ref={inputRef}
              type="text"
              className="chat-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={chatT.placeholder}
              disabled={sending}
            />
            <button
              type="submit"
              className="chat-send-btn"
              disabled={!input.trim() || sending}
              aria-label={chatT.send}
            >
              <Send size={16} />
            </button>
          </form>
        </section>
      )}

      {/* Floating Toggle Button */}
      <button
        type="button"
        className="chat-fab"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={chatT.fabLabel}
      >
        {open ? <X size={20} /> : <MessageCircle size={20} />}
        <span>{chatT.fabLabel}</span>
      </button>
    </div>
  );
}

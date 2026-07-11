"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, Send, X } from "lucide-react";
import { useChatbotStore } from "@/stores/chatbot-store";
import { getReply, type ReplyKey } from "./engine";
import { cn } from "@/lib/utils";

const ACTIONS = ["create", "quote", "consulting", "callback"] as const;
let idCounter = 0;
const nextId = () => `m${++idCounter}`;

export function Chatbot() {
  const t = useTranslations("chatbot");
  const { open, messages, setOpen, toggle, push } = useChatbotStore();
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);

  // Greeting on first open
  useEffect(() => {
    if (open && messages.length === 0) {
      push({ id: nextId(), role: "bot", text: t("greeting") });
    }
  }, [open, messages.length, push, t]);

  // Autoscroll
  useEffect(() => {
    listRef.current?.scrollTo({
      top: listRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, typing]);

  const respond = (key: ReplyKey) => {
    setTyping(true);
    window.setTimeout(() => {
      push({ id: nextId(), role: "bot", text: t(`replies.${key}`) });
      setTyping(false);
    }, 700);
  };

  const sendText = async (text: string) => {
    if (!text.trim() || typing) return;
    push({ id: nextId(), role: "user", text: text.trim() });
    setInput("");
    respond(await getReply(text));
  };

  const sendAction = (key: (typeof ACTIONS)[number]) => {
    if (typing) return;
    push({ id: nextId(), role: "user", text: t(`actions.${key}`) });
    respond(key);
  };

  const goToForm = () => {
    setOpen(false);
    document
      .getElementById("contact")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      {/* Trigger */}
      <motion.button
        type="button"
        onClick={toggle}
        aria-label={open ? t("close") : t("open")}
        data-cursor-hover
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.2, duration: 0.5 }}
        className="fixed bottom-6 right-6 z-70 flex size-14 items-center justify-center rounded-full bg-gradient-to-r from-primary to-secondary text-white shadow-[0_8px_32px_-8px_var(--glow-primary)] transition-transform hover:scale-105"
      >
        {open ? (
          <X className="size-6" aria-hidden />
        ) : (
          <MessageCircle className="size-6" aria-hidden />
        )}
      </motion.button>

      {/* Window */}
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label={t("title")}
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="glass fixed bottom-24 right-6 z-70 flex h-[520px] w-[calc(100vw-3rem)] max-w-sm flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center gap-3 border-b border-border-glass px-5 py-4">
              <span className="relative flex size-9 items-center justify-center rounded-full bg-gradient-to-r from-primary to-secondary text-white">
                <MessageCircle className="size-4" aria-hidden />
                <span className="absolute -right-0.5 -top-0.5 size-2.5 rounded-full bg-green-400 ring-2 ring-bg" />
              </span>
              <div>
                <p className="text-sm font-semibold">{t("title")}</p>
              </div>
            </div>

            {/* Messages */}
            <div
              ref={listRef}
              className="flex-1 space-y-3 overflow-y-auto px-5 py-4"
            >
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={cn(
                    "max-w-[85%] whitespace-pre-line rounded-2xl px-4 py-2.5 text-sm leading-relaxed",
                    m.role === "bot"
                      ? "bg-surface-glass text-foreground"
                      : "ml-auto bg-gradient-to-r from-primary to-secondary text-white",
                  )}
                >
                  {m.text}
                </div>
              ))}
              {typing && (
                <div className="flex w-16 items-center justify-center gap-1 rounded-2xl bg-surface-glass px-4 py-3">
                  {[0, 1, 2].map((i) => (
                    <span
                      key={i}
                      className="size-1.5 animate-bounce rounded-full bg-muted"
                      style={{ animationDelay: `${i * 120}ms` }}
                    />
                  ))}
                </div>
              )}
              {/* Quick actions + form CTA after any bot reply */}
              {!typing && messages.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {ACTIONS.map((a) => (
                    <button
                      key={a}
                      type="button"
                      onClick={() => sendAction(a)}
                      className="rounded-full border border-border-glass px-3.5 py-1.5 text-xs text-muted transition-colors hover:border-primary hover:text-primary"
                    >
                      {t(`actions.${a}`)}
                    </button>
                  ))}
                  {messages.length > 1 && (
                    <button
                      type="button"
                      onClick={goToForm}
                      className="rounded-full bg-primary/10 px-3.5 py-1.5 text-xs font-medium text-primary transition-colors hover:bg-primary/20"
                    >
                      {t("goToForm")}
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* Input */}
            <form
              className="flex items-center gap-2 border-t border-border-glass p-3"
              onSubmit={(e) => {
                e.preventDefault();
                void sendText(input);
              }}
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={t("inputPlaceholder")}
                aria-label={t("inputPlaceholder")}
                className="h-11 flex-1 rounded-full bg-surface-glass px-4 text-sm text-foreground placeholder:text-faint focus:outline-none"
              />
              <button
                type="submit"
                aria-label={t("send")}
                disabled={!input.trim() || typing}
                className="flex size-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-primary to-secondary text-white transition-opacity disabled:opacity-40"
              >
                <Send className="size-4" aria-hidden />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

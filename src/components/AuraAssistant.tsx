import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Bot, MessageCircle, RotateCcw, Send, Square, X } from 'lucide-react';
import {
  CHATBOT_CONFIG,
  CHATBOT_KNOWLEDGE,
} from '../config/chatbotKnowledge';
import { getWhatsAppLink } from '../config/siteConfig';

type PreferredLang = 'auto' | 'en' | 'hi';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  note?: string;
}

function getQuickInfoMatch(
  message: string,
  lang: PreferredLang
): string | null {
  const lower = message.toLowerCase();
  const isHindi = lang === 'hi' || /[\u0900-\u097F]/.test(message);
  for (const entry of CHATBOT_KNOWLEDGE) {
    if (entry.keywords.some((kw) => lower.includes(kw.toLowerCase()))) {
      return isHindi ? entry.answerHi : entry.answerEn;
    }
  }
  return null;
}

function createWelcomeMessage(lang: PreferredLang): ChatMessage {
  return {
    id: `welcome-${lang}-${Date.now()}`,
    role: 'assistant',
    text: lang === 'hi' ? CHATBOT_CONFIG.welcomeHi : CHATBOT_CONFIG.welcomeEn,
  };
}

export function AuraAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [lang, setLang] = useState<PreferredLang>('auto');
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    createWelcomeMessage('auto'),
  ]);

  const scrollRef = useRef<HTMLDivElement | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading, isOpen]);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const stopStreaming = () => {
    abortRef.current?.abort();
    abortRef.current = null;
    setLoading(false);
  };

  const handleLanguageSwitch = (nextLang: PreferredLang) => {
    if (nextLang === lang) return;
    stopStreaming();
    setLang(nextLang);
    setMessages((prev) =>
      prev.length <= 1 ? [createWelcomeMessage(nextLang)] : prev
    );
  };

  const handleResetChat = () => {
    stopStreaming();
    setInput('');
    setMessages([createWelcomeMessage(lang)]);
  };

  const sendMessage = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const assistantId = `a-${Date.now() + 1}`;
    const historyPayload = [...messages, userMsg].slice(-12).map((m) => ({
      role: m.role,
      text: m.text,
    }));

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    const controller = new AbortController();
    abortRef.current = controller;

    let addedAssistantBubble = false;
    const upsertAssistant = (text: string, note?: string) => {
      if (!addedAssistantBubble) {
        addedAssistantBubble = true;
        setMessages((prev) => [
          ...prev,
          { id: assistantId, role: 'assistant', text, note },
        ]);
      } else {
        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantId ? { ...m, text, ...(note ? { note } : {}) } : m
          )
        );
      }
    };

    try {
      const response = await fetch('/api/chat/stream', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          lang,
          history: historyPayload,
        }),
        signal: controller.signal,
      });

      const contentType = response.headers.get('content-type') || '';

      if (!response.ok || !contentType.includes('text/event-stream')) {
        let errorText = 'Live AI is temporarily unavailable right now.';
        let isNoKey = false;
        if (contentType.includes('application/json')) {
          const data = (await response.json()) as {
            error?: string;
            code?: string;
          };
          if (data.error) errorText = data.error;
          isNoKey = data.code === 'NO_API_KEY';
        }

        // If the streaming endpoint isn't available (e.g. host buffering or route fallback), try /api/chat once
        if (!isNoKey) {
          try {
            const fallbackRes = await fetch('/api/chat', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                message: trimmed,
                lang,
                history: historyPayload,
              }),
              signal: controller.signal,
            });
            const fallbackType = fallbackRes.headers.get('content-type') || '';
            if (fallbackRes.ok && fallbackType.includes('application/json')) {
              const fallbackData = (await fallbackRes.json()) as { reply?: string };
              if (fallbackData.reply) {
                upsertAssistant(fallbackData.reply);
                return;
              }
            }
          } catch {
            // Continue to honest error handling below
          }
        }

        const quick = getQuickInfoMatch(trimmed, lang);
        if (quick) {
          upsertAssistant(
            quick,
            isNoKey
              ? 'Quick info • Add GEMINI_API_KEY in your hosting environment variables for full real-time AI answers in every language.'
              : 'Quick info • Live AI is temporarily unavailable.'
          );
        } else {
          upsertAssistant(
            errorText,
            isNoKey
              ? 'Once configured, AURA Assistant will answer every question in real time in any language.'
              : undefined
          );
        }
        return;
      }

      const reader = response.body?.getReader();
      if (!reader) {
        throw new Error('Streaming not supported');
      }

      const decoder = new TextDecoder();
      let buffer = '';
      let accumulated = '';
      let currentEvent = 'message';

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });

        const lines = buffer.split(/\r?\n/);
        buffer = lines.pop() ?? '';

        for (const rawLine of lines) {
          const line = rawLine.trim();
          if (!line) {
            currentEvent = 'message';
            continue;
          }
          if (line.startsWith(':')) {
            continue;
          }
          if (line.startsWith('event:')) {
            currentEvent = line.slice(6).trim();
            continue;
          }
          if (line.startsWith('data:')) {
            const payloadStr = line.slice(5).trim();
            try {
              const payload = JSON.parse(payloadStr) as {
                text?: string;
                error?: string;
              };
              if (currentEvent === 'chunk' && payload.text) {
                accumulated += payload.text;
                upsertAssistant(accumulated);
              } else if (currentEvent === 'error' && payload.error) {
                upsertAssistant(
                  accumulated
                    ? `${accumulated}\n\n(${payload.error})`
                    : payload.error
                );
              }
            } catch {
              // Ignore malformed SSE fragment
            }
          }
        }
      }

      if (!accumulated.trim() && !addedAssistantBubble) {
        const retryRes = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            message: trimmed,
            lang,
            history: historyPayload,
          }),
          signal: controller.signal,
        });
        if (retryRes.ok) {
          const retryData = (await retryRes.json()) as { reply?: string };
          if (retryData.reply) {
            upsertAssistant(retryData.reply);
            return;
          }
        }
        upsertAssistant(
          'AI service is busy right now. Please try again in a moment.'
        );
      }
    } catch (err) {
      if ((err as Error)?.name === 'AbortError') {
        return;
      }
      const quick = getQuickInfoMatch(trimmed, lang);
      if (quick) {
        upsertAssistant(
          quick,
          'Quick info • Live AI connection is currently unavailable.'
        );
      } else {
        upsertAssistant(
          'Unable to connect to live AI right now. Please try again or tap WhatsApp below.'
        );
      }
    } finally {
      abortRef.current = null;
      setLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const quickPrompts =
    lang === 'hi'
      ? CHATBOT_CONFIG.quickPromptsHi
      : CHATBOT_CONFIG.quickPromptsEn;

  return (
    <>
      {/* Launcher Button positioned cleanly above WhatsApp */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={
          isOpen
            ? `Close ${CHATBOT_CONFIG.assistantName}`
            : `Open ${CHATBOT_CONFIG.assistantName}`
        }
        className="fixed bottom-20 right-5 z-40 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#0B0B0B] border border-[#C6A15B] text-[#C6A15B] shadow-lg transition-transform duration-150 hover:scale-105 cursor-pointer"
      >
        {isOpen ? (
          <X className="w-5 h-5" aria-hidden="true" />
        ) : (
          <Bot className="w-5 h-5" aria-hidden="true" />
        )}
        <span className="font-label text-[12px] font-bold uppercase tracking-[0.06em] hidden sm:inline">
          {CHATBOT_CONFIG.assistantName}
        </span>
      </button>

      {/* Chat Drawer */}
      {isOpen && (
        <div
          role="dialog"
          aria-label={CHATBOT_CONFIG.assistantName}
          className="fixed bottom-36 right-4 sm:right-5 z-50 w-[calc(100vw-2rem)] sm:w-[385px] max-h-[72vh] h-[520px] bg-white border border-[#C6A15B] rounded-[6px] shadow-2xl flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="bg-[#0B0B0B] text-[#F8F4EC] px-4 py-3 flex items-center justify-between gap-2 border-b border-[#C6A15B]/40 shrink-0">
            <div className="flex flex-col min-w-0">
              <span className="font-display text-[20px] leading-tight font-semibold text-[#C6A15B] truncate">
                {CHATBOT_CONFIG.assistantName}
              </span>
              <span className="font-body text-[11px] text-[#C9C6C5] truncate">
                {lang === 'hi'
                  ? 'हर भाषा में रियल-टाइम AI'
                  : 'Real-time AI • Every Language'}
              </span>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <div className="flex items-center bg-[#1C1B1B] rounded-[4px] p-0.5 border border-[#474646]">
                {(
                  [
                    { id: 'auto', label: 'Auto' },
                    { id: 'en', label: 'EN' },
                    { id: 'hi', label: 'हिंदी' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleLanguageSwitch(item.id)}
                    className={`px-1.5 py-1 text-[10px] font-bold rounded-[3px] cursor-pointer transition-colors ${
                      lang === item.id
                        ? 'bg-[#C6A15B] text-[#271900]'
                        : 'text-[#C9C6C5] hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              <button
                type="button"
                aria-label="New chat"
                title="New chat"
                onClick={handleResetChat}
                className="p-1 text-[#C9C6C5] hover:text-white cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Close chat"
                onClick={() => setIsOpen(false)}
                className="p-1 text-[#C9C6C5] hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-4 bg-[#F8F4EC] flex flex-col gap-3"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`max-w-[88%] flex flex-col gap-1 ${
                  msg.role === 'user' ? 'self-end items-end' : 'self-start items-start'
                }`}
              >
                <div
                  className={`rounded-[6px] px-3.5 py-2.5 text-[13px] leading-[20px] whitespace-pre-line break-words ${
                    msg.role === 'user'
                      ? 'bg-[#641C32] text-white'
                      : 'bg-white border border-[#D9C1C4] text-[#0B0B0B]'
                  }`}
                >
                  {msg.text}
                </div>
                {msg.note && (
                  <span className="font-body text-[10px] leading-[14px] text-[#6A6763] px-1">
                    {msg.note}
                  </span>
                )}
              </div>
            ))}

            {loading &&
              messages[messages.length - 1]?.role !== 'assistant' && (
                <div className="self-start bg-white border border-[#D9C1C4] text-[#474646] rounded-[6px] px-3.5 py-2.5 text-[13px]">
                  {lang === 'hi' ? 'सोच रहे हैं...' : 'Thinking...'}
                </div>
              )}

            {/* Quick Suggestions when just welcome message is shown */}
            {messages.length === 1 && !loading && (
              <div className="pt-1 flex flex-col gap-1.5">
                <span className="font-label text-[10px] font-bold uppercase tracking-[0.08em] text-[#775A1A]">
                  {lang === 'hi' ? 'सुझाए गए सवाल' : 'Suggested questions'}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {quickPrompts.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => void sendMessage(prompt)}
                      className="text-left px-2.5 py-1.5 bg-white border border-[#D9C1C4] hover:border-[#C6A15B] rounded-[4px] font-body text-[12px] text-[#0B0B0B] transition-colors cursor-pointer"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* WhatsApp Handoff Strip */}
          <div className="px-4 py-2 bg-[#FFEFD7]/60 border-t border-[#D9C1C4] flex items-center justify-between gap-2 shrink-0">
            <span className="font-body text-[11px] text-[#474646]">
              {lang === 'hi'
                ? 'तुरंत कोटेशन चाहिए?'
                : 'Need a customised quote?'}
            </span>
            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-label text-[11px] font-bold uppercase tracking-[0.06em] text-[#1B7A43] hover:opacity-80"
            >
              <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          </div>

          {/* Input Form */}
          <form
            onSubmit={handleSubmit}
            className="p-3 bg-white border-t border-[#D9C1C4] flex items-center gap-2 shrink-0"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                lang === 'hi'
                  ? 'किसी भी भाषा में कुछ भी पूछें...'
                  : 'Ask anything in any language...'
              }
              className="flex-1 min-w-0 px-3 py-2 bg-[#F8F4EC] border border-[#D9C1C4] rounded-[4px] font-body text-[13px] text-[#0B0B0B] focus:border-[#641C32] outline-none"
            />
            {loading ? (
              <button
                type="button"
                onClick={stopStreaming}
                aria-label="Stop generating"
                className="inline-flex items-center justify-center w-9 h-9 rounded-[4px] bg-[#0B0B0B] text-[#C6A15B] hover:bg-[#271900] transition-colors shrink-0 cursor-pointer"
              >
                <Square className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="submit"
                disabled={!input.trim()}
                aria-label="Send message"
                className="inline-flex items-center justify-center w-9 h-9 rounded-[4px] bg-[#641C32] text-white hover:bg-[#3F0017] disabled:opacity-40 transition-colors shrink-0 cursor-pointer"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </form>
        </div>
      )}
    </>
  );
}

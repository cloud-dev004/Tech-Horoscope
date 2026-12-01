import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Bot, Send, Mic, MicOff, X, Sparkles, RotateCcw } from "lucide-react";
import { sendChatMessage } from "../../services/chatService.js";
import "./ChatBot.css";

/* ── Constants ────────────────────────────────────────────────────────────── */

const GREETING = `Hi! I am Mini Bot 🤖

I can help you learn about his skills, projects, experience, and more.

You can type your question or use voice input.

What would you like to know?`;

const SUGGESTIONS = [
  "Tell me about Manikandan",
  "What are his technical skills?",
  "Tell me about his projects",
  "What is MockVoice AI Interview Coach?",
  "Tell me about his internship",
  "Tell me about his education",
  "What technologies does he use?",
  "How can I contact him?",
];

/* ── Helpers ──────────────────────────────────────────────────────────────── */

function useAutoResizeTextarea(ref, value) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = Math.min(el.scrollHeight, 100) + "px";
  }, [value, ref]);
}

/**
 * Lightweight inline renderer.
 * Converts the AI plain-text response into clean JSX.
 * Handles: **bold**, bullet lines (- / • / * at line start), numbered lists,
 * and paragraph breaks - without any external library.
 */
function renderMarkdown(text) {
  if (!text) return null;

  // Split into lines, then group into paragraphs / list blocks
  const lines = text.split("\n");
  const elements = [];
  let listBuffer = [];
  let keyCounter = 0;

  const flushList = () => {
    if (listBuffer.length === 0) return;
    elements.push(
      <ul key={`ul-${keyCounter++}`} className="chatbot-list">
        {listBuffer.map((item, i) => (
          <li key={i}>{renderInline(item)}</li>
        ))}
      </ul>,
    );
    listBuffer = [];
  };

  for (let i = 0; i < lines.length; i++) {
    const raw = lines[i];
    const trimmed = raw.trim();

    // Skip horizontal rules
    if (/^[-_*]{3,}$/.test(trimmed)) continue;

    // Detect bullet line: starts with -, *, •, or number.
    const bulletMatch = trimmed.match(/^(?:[-*•]|\d+[.)]) +(.+)$/);
    if (bulletMatch) {
      listBuffer.push(bulletMatch[1]);
      continue;
    }

    // Non-bullet line - flush any pending list first
    flushList();

    // Strip leading Markdown headings (### / ## / #)
    const headingStripped = trimmed.replace(/^#{1,6}\s+/, "");

    if (headingStripped === "") {
      // Blank line - paragraph break (only if not first element)
      if (elements.length > 0) {
        elements.push(
          <div key={`br-${keyCounter++}`} className="chatbot-para-break" />,
        );
      }
    } else {
      elements.push(
        <p key={`p-${keyCounter++}`} className="chatbot-para">
          {renderInline(headingStripped)}
        </p>,
      );
    }
  }

  flushList();
  return elements;
}

/** Handles **bold** inline within a line of text */
function renderInline(text) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    }
    return part;
  });
}

/* ── Typing Indicator ─────────────────────────────────────────────────────── */
const TypingIndicator = ({ status }) => (
  <div
    className="chatbot-typing-wrap"
    aria-label={status || "Assistant is typing"}
  >
    <div className="chatbot-typing">
      <div className="chatbot-typing-dot" />
      <div className="chatbot-typing-dot" />
      <div className="chatbot-typing-dot" />
    </div>
    {status && <span className="chatbot-typing-status">{status}</span>}
  </div>
);

/* ── Message Bubble ───────────────────────────────────────────────────────── */
const MessageBubble = ({ message }) => (
  <motion.div
    className={`chatbot-message chatbot-message--${message.role}`}
    initial={{ opacity: 0, y: 8 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.25, ease: "easeOut" }}
  >
    <div className={`chatbot-bubble chatbot-bubble--${message.role}`}>
      {message.role === "assistant"
        ? renderMarkdown(message.content)
        : message.content}
    </div>
  </motion.div>
);

/* ── Main ChatBot Component ───────────────────────────────────────────────── */
const ChatBot = () => {
  const prefersReducedMotion = useReducedMotion();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: "assistant", content: GREETING },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [loadingStatus, setLoadingStatus] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const [error, setError] = useState(null);
  const [isListening, setIsListening] = useState(false);
  const [voiceSupported, setVoiceSupported] = useState(false);
  const [voiceStatus, setVoiceStatus] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(true);
  const [followUps, setFollowUps] = useState([]);

  const messagesEndRef = useRef(null);
  const messagesContainerRef = useRef(null);
  const panelRef = useRef(null);
  const isNearBottomRef = useRef(true);
  const prevMessagesCountRef = useRef(messages.length);
  const textareaRef = useRef(null);
  const recognitionRef = useRef(null);
  const streamTimerRef = useRef(null);

  useAutoResizeTextarea(textareaRef, inputValue);

  /* ── Track User Scroll Position ─────────────────────────────────────────── */
  const handleScroll = useCallback(() => {
    const container = messagesContainerRef.current;
    if (!container) return;
    const threshold = 80;
    const distanceFromBottom =
      container.scrollHeight - container.scrollTop - container.clientHeight;
    isNearBottomRef.current = distanceFromBottom <= threshold;
  }, []);

  /* ── Check Voice Support ────────────────────────────────────────────────── */
  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    setVoiceSupported(!!SpeechRecognition);
  }, []);

  /* ── Auto-scroll ─────────────────────────────────────────────────────────── */
  // Only auto-scroll when:
  //   a) a new message was added (user sent or AI replied)
  //   b) the typing indicator appears AND the user is already near the bottom
  // Never force-scroll while user is reading old messages.
  useEffect(() => {
    const isNewMessage = messages.length > prevMessagesCountRef.current;
    prevMessagesCountRef.current = messages.length;

    if (isNewMessage && isNearBottomRef.current) {
      messagesEndRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    } else if (isLoading && isNearBottomRef.current) {
      messagesEndRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    }
  }, [messages, isLoading]);

  /* ── Focus input on open ────────────────────────────────────────────────── */
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        textareaRef.current?.focus();
        messagesEndRef.current?.scrollIntoView({
          behavior: "auto",
          block: "nearest",
        });
      }, 300);
    }
  }, [isOpen]);

  const stopStreaming = useCallback(() => {
    if (streamTimerRef.current) {
      clearInterval(streamTimerRef.current);
      streamTimerRef.current = null;
    }
    setIsStreaming(false);
  }, []);

  const streamAssistantReply = useCallback(
    (fullText, topicId, nextFollowUps) => {
      stopStreaming();

      if (prefersReducedMotion || !fullText) {
        setMessages((prev) => [
          ...prev,
          { role: "assistant", content: fullText, topicId },
        ]);
        setFollowUps(nextFollowUps || []);
        return;
      }

      // Split preserving whitespace/newlines so markdown bullets stream cleanly
      const tokens = fullText.split(/(\s+)/);
      const step = Math.max(2, Math.ceil(tokens.length / 22));
      let cursor = 0;

      setIsStreaming(true);
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "", topicId },
      ]);

      streamTimerRef.current = setInterval(() => {
        cursor = Math.min(tokens.length, cursor + step);
        const partial = tokens.slice(0, cursor).join("");

        setMessages((prev) => {
          if (prev.length === 0) return prev;
          const next = [...prev];
          next[next.length - 1] = {
            ...next[next.length - 1],
            content: partial,
          };
          return next;
        });

        if (isNearBottomRef.current) {
          messagesEndRef.current?.scrollIntoView({
            behavior: "auto",
            block: "nearest",
          });
        }

        if (cursor >= tokens.length) {
          stopStreaming();
          setFollowUps(nextFollowUps || []);
        }
      }, 18);
    },
    [prefersReducedMotion, stopStreaming],
  );

  const handleReset = useCallback(() => {
    stopStreaming();
    setMessages([{ role: "assistant", content: GREETING }]);
    setFollowUps([]);
    setShowSuggestions(true);
    setError(null);
    setLoadingStatus("");
    setIsLoading(false);
    setTimeout(() => textareaRef.current?.focus(), 50);
  }, [stopStreaming]);

  /* ── Send Message ───────────────────────────────────────────────────────── */
  const handleSend = useCallback(
    async (textOverride) => {
      const text = (textOverride ?? inputValue).trim();
      if (!text || isLoading || isStreaming) return;

      const userMessage = { role: "user", content: text };
      const updatedMessages = [...messages, userMessage];

      isNearBottomRef.current = true;
      setMessages(updatedMessages);
      setInputValue("");
      setError(null);
      setLoadingStatus("Thinking...");
      setIsLoading(true);
      setShowSuggestions(false);
      setFollowUps([]);

      try {
        const historyToSend = updatedMessages.filter(
          (m) => m.role === "user" || m.role === "assistant",
        );
        const result = await sendChatMessage(historyToSend, {
          onStatus: (status) => setLoadingStatus(status),
        });
        const replyText =
          typeof result === "string" ? result : result?.text || "";
        const nextFollowUps =
          typeof result === "object" ? result?.followUps || [] : [];
        const topicId =
          typeof result === "object" ? result?.topicId || null : null;

        setIsLoading(false);
        setLoadingStatus("");
        streamAssistantReply(replyText, topicId, nextFollowUps);
      } catch (err) {
        setIsLoading(false);
        setLoadingStatus("");
        setError(
          err.message ||
            "Sorry, I couldn't process that right now. Please try again.",
        );
      } finally {
        setTimeout(() => textareaRef.current?.focus(), 50);
      }
    },
    [inputValue, isLoading, isStreaming, messages, streamAssistantReply],
  );

  /* ── Keyboard Handler ────────────────────────────────────────────────────── */
  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        handleSend();
      }
    },
    [handleSend],
  );

  /* ── Voice Input ─────────────────────────────────────────────────────────── */
  const toggleVoice = useCallback(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setError(
        "Voice input isn't supported in this browser. You can still type your question.",
      );
      return;
    }

    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      setVoiceStatus("");
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.lang = "en-US";
      recognition.interimResults = true;
      recognition.maxAlternatives = 1;
      recognitionRef.current = recognition;

      recognition.onstart = () => {
        setIsListening(true);
        setVoiceStatus("Listening... speak now");
        setError(null);
      };

      recognition.onresult = (event) => {
        const transcript = Array.from(event.results)
          .map((r) => r[0].transcript)
          .join("");
        setInputValue(transcript);
        if (event.results[event.results.length - 1].isFinal) {
          setVoiceStatus("Transcript ready - click Send to submit");
        }
      };

      recognition.onerror = (event) => {
        setIsListening(false);
        setVoiceStatus("");
        if (event.error === "not-allowed") {
          setError(
            "Microphone access was denied. Please allow microphone access in your browser settings.",
          );
        } else if (event.error === "no-speech") {
          setError("No speech detected. Please try again.");
        } else {
          setError(
            "Voice recognition encountered an error. Please try typing instead.",
          );
        }
      };

      recognition.onend = () => {
        setIsListening(false);
        if (voiceStatus === "Listening... speak now") {
          setVoiceStatus("");
        }
      };

      recognition.start();
    } catch {
      setError("Could not start voice recognition. Please try typing instead.");
      setIsListening(false);
    }
  }, [isListening, voiceStatus]);

  /* ── Cleanup on unmount ──────────────────────────────────────────────────── */
  useEffect(() => {
    return () => {
      recognitionRef.current?.stop();
      stopStreaming();
    };
  }, [stopStreaming]);

  /* ── Render ──────────────────────────────────────────────────────────────── */
  return (
    <>
      {/* ── Floating Trigger: Robot Face + Floating 'Ask Portfolio AI' Animation ── */}
      <AnimatePresence>
        {!isOpen && (
          <div className="chatbot-trigger" aria-label="Open AI Assistant">
            {/* Floating 'Ask Portfolio AI' companion pill with gentle floating bob */}
            <motion.div
              className="chatbot-floating-pill"
              onClick={() => setIsOpen(true)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setIsOpen(true);
                }
              }}
              aria-label="Ask Portfolio AI"
              initial={{ opacity: 0, x: 12, scale: 0.92 }}
              animate={
                prefersReducedMotion
                  ? { opacity: 1, x: 0, scale: 1 }
                  : {
                      opacity: 1,
                      x: 0,
                      scale: 1,
                      y: [0, -5, 0],
                    }
              }
              exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.15 } }}
              transition={
                prefersReducedMotion
                  ? { duration: 0.2 }
                  : {
                      y: {
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut",
                      },
                      duration: 0.3,
                    }
              }
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
            >
              <span className="chatbot-floating-pill-text">
                Ask Portfolio AI
              </span>
            </motion.div>

            {/* Robot Face Trigger Button */}
            <motion.button
              className="chatbot-robot-btn"
              onClick={() => setIsOpen(true)}
              aria-label="Open Portfolio AI Assistant"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={
                prefersReducedMotion
                  ? { opacity: 1, scale: 1 }
                  : {
                      opacity: 1,
                      scale: 1,
                      y: [0, -4, 0],
                    }
              }
              exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.15 } }}
              transition={
                prefersReducedMotion
                  ? { duration: 0.2 }
                  : {
                      y: {
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 0.25,
                      },
                      duration: 0.3,
                    }
              }
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
            >
              <Bot size={24} className="chatbot-robot-icon" />
            </motion.button>
          </div>
        )}
      </AnimatePresence>

      {/* ── Chat Panel ───────────────────────────────────────────────────── */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            ref={panelRef}
            className="chatbot-panel chat-panel"
            data-lenis-prevent="true"
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
            role="dialog"
            aria-label="Mini Bot Chat"
            aria-modal="true"
          >
            {/* ── Header ─────────────────────────────────────────────────── */}
            <div className="chatbot-header chat-header">
              <div className="chatbot-header-left">
                <div className="chatbot-header-avatar" aria-hidden="true">
                  <Sparkles size={16} className="chatbot-icon" />
                </div>
                <div>
                  <div className="chatbot-header-name">Mini Bot 🤖</div>
                  <div className="chatbot-header-sub">
                    Skills, projects &amp; AWS assistant
                  </div>
                </div>
              </div>
              <div className="chatbot-header-actions">
                {messages.length > 1 && (
                  <button
                    className="chatbot-close-btn"
                    onClick={handleReset}
                    aria-label="Reset conversation"
                    title="Start new conversation"
                  >
                    <RotateCcw size={14} />
                  </button>
                )}
                <button
                  className="chatbot-close-btn"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close chat panel"
                >
                  <X size={15} />
                </button>
              </div>
            </div>

            {/* ── Messages ───────────────────────────────────────────────── */}
            <div
              ref={messagesContainerRef}
              onScroll={handleScroll}
              className="chatbot-messages chat-messages"
              data-lenis-prevent="true"
              role="log"
              aria-live="polite"
              aria-label="Chat messages"
            >
              {messages.map((msg, idx) => (
                <MessageBubble key={idx} message={msg} />
              ))}

              {/* ── Quick Suggestions ───────────────────────────────────────── */}
              <AnimatePresence>
                {showSuggestions && !isLoading && (
                  <motion.div
                    className="chatbot-suggestions"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    aria-label="Quick question suggestions"
                  >
                    {SUGGESTIONS.map((q) => (
                      <button
                        key={q}
                        className="chatbot-suggestion-btn"
                        onClick={() => handleSend(q)}
                        disabled={isLoading}
                        aria-label={`Ask: ${q}`}
                      >
                        {q}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* ── Contextual Follow-Up Chips ─────────────────────────────── */}
              <AnimatePresence>
                {!showSuggestions &&
                  !isLoading &&
                  !isStreaming &&
                  followUps.length > 0 && (
                    <motion.div
                      className="chatbot-suggestions chatbot-followups"
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      aria-label="Follow-up suggestions"
                    >
                      {followUps.map((q) => (
                        <button
                          key={q}
                          className="chatbot-suggestion-btn"
                          onClick={() => handleSend(q)}
                          disabled={isLoading || isStreaming}
                          aria-label={`Ask: ${q}`}
                        >
                          {q}
                        </button>
                      ))}
                    </motion.div>
                  )}
              </AnimatePresence>

              {isLoading && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <TypingIndicator status={loadingStatus} />
                </motion.div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* ── Error ──────────────────────────────────────────────────── */}
            <AnimatePresence>
              {error && (
                <motion.div
                  className="chatbot-error"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  role="alert"
                >
                  {error}
                </motion.div>
              )}
            </AnimatePresence>

            {/* ── Voice Status ────────────────────────────────────────────── */}
            <AnimatePresence>
              {voiceStatus && (
                <motion.div
                  className="chatbot-voice-status"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  aria-live="polite"
                >
                  {voiceStatus}
                </motion.div>
              )}
            </AnimatePresence>

            {/* ── Input Area ─────────────────────────────────────────────── */}
            <div className="chatbot-input-area chat-input">
              <div
                className={`chatbot-input-row${isListening ? " chatbot-input-row--listening" : ""}`}
              >
                <textarea
                  ref={textareaRef}
                  className="chatbot-textarea"
                  placeholder={
                    isListening
                      ? "Listening..."
                      : "Type your message or speak..."
                  }
                  value={inputValue}
                  onChange={(e) => {
                    setInputValue(e.target.value);
                    setError(null);
                  }}
                  onKeyDown={handleKeyDown}
                  disabled={isLoading || isStreaming}
                  rows={1}
                  aria-label="Chat message input"
                  aria-multiline="true"
                />

                {/* Microphone button */}
                <button
                  className={`chatbot-input-btn chatbot-mic-btn${isListening ? " chatbot-mic-btn--active" : ""}`}
                  onClick={toggleVoice}
                  disabled={isLoading || isStreaming}
                  aria-label={
                    isListening
                      ? "Stop voice input"
                      : voiceSupported
                        ? "Start voice input"
                        : "Voice input not supported"
                  }
                  title={
                    voiceSupported
                      ? isListening
                        ? "Stop listening"
                        : "Start voice input"
                      : "Voice not supported in this browser"
                  }
                >
                  {isListening ? <MicOff size={15} /> : <Mic size={15} />}
                </button>

                {/* Send button */}
                <button
                  className="chatbot-input-btn chatbot-send-btn"
                  onClick={() => handleSend()}
                  disabled={isLoading || isStreaming || !inputValue.trim()}
                  aria-label="Send message"
                >
                  <Send size={14} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ChatBot;

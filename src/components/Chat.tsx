"use client";

import { useChat } from "ai/react";
import { useEffect, useRef, useState } from "react";

const STARTER_PROMPTS = [
  "Where is Cardiology?",
  "I have chest pain — which department should I go to?",
  "How do I get to Radiology from the Main Entrance?",
  "Where can I get a blood test?",
];

export default function Chat() {
  const {
    messages,
    input,
    handleInputChange,
    handleSubmit,
    isLoading,
    error,
    stop,
    reload,
    setInput,
  } = useChat({
    api: "/api/chat",
  });

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [hasStarted, setHasStarted] = useState(false);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    setHasStarted(true);
    handleSubmit(e);
  };

  const sendStarter = (text: string) => {
    setInput(text);
    setHasStarted(true);
    // Small delay so setInput is applied before submit
    setTimeout(() => {
      const form = document.getElementById("chat-form") as HTMLFormElement;
      form?.requestSubmit();
    }, 50);
  };

  const isEmpty = messages.length === 0 && !isLoading;
  const isStreaming = isLoading && messages[messages.length - 1]?.role === "assistant";
  const showError = !!error;

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)] max-w-3xl mx-auto w-full">
      {/* Messages area */}
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-5">
        {/* EMPTY STATE */}
        {isEmpty && (
          <div className="flex flex-col items-center justify-center h-full text-center px-4">
            <div className="w-16 h-16 bg-sky-100 rounded-2xl flex items-center justify-center mb-5">
              <svg
                className="w-8 h-8 text-sky-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
                />
              </svg>
            </div>
            <h2 className="text-xl font-semibold text-slate-800 mb-2">
              Hospital Navigator
            </h2>
            <p className="text-slate-500 max-w-md mb-8 text-sm leading-relaxed">
              I can help you find any department, get walking directions, check
              hours, or recommend the right place based on your needs.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-lg">
              {STARTER_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  onClick={() => sendStarter(prompt)}
                  className="text-left text-sm bg-white border border-slate-200 hover:border-sky-300 hover:bg-sky-50 rounded-xl px-4 py-3 transition shadow-sm"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* MESSAGE LIST */}
        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                m.role === "user"
                  ? "bg-sky-600 text-white rounded-br-md"
                  : "bg-white border border-slate-200 text-slate-700 shadow-sm rounded-bl-md"
              }`}
            >
              {m.content}
            </div>
          </div>
        ))}

        {/* LOADING / STREAMING STATE */}
        {isLoading && messages[messages.length - 1]?.role !== "assistant" && (
          <div className="flex justify-start">
            <div className="bg-white border border-slate-200 rounded-2xl rounded-bl-md px-4 py-3 shadow-sm">
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.3s]" />
                <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.15s]" />
                <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" />
              </div>
            </div>
          </div>
        )}

        {/* ERROR STATE */}
        {showError && (
          <div className="flex justify-start">
            <div className="bg-red-50 border border-red-200 text-red-700 rounded-2xl rounded-bl-md px-4 py-3 text-sm max-w-[85%]">
              <p className="font-medium mb-1">Something went wrong</p>
              <p className="text-red-600/80 mb-3">
                {error?.message || "Failed to get a reply. Please try again."}
              </p>
              <button
                onClick={() => reload()}
                className="text-xs font-medium bg-red-100 hover:bg-red-200 text-red-700 px-3 py-1.5 rounded-lg transition"
              >
                Retry
              </button>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input area */}
      <div className="border-t border-slate-200 bg-white px-4 py-4">
        {isLoading && (
          <div className="flex justify-center mb-3">
            <button
              onClick={stop}
              className="text-xs font-medium text-slate-500 hover:text-slate-700 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-full transition flex items-center gap-1.5"
            >
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                <rect x="6" y="6" width="12" height="12" rx="1" />
              </svg>
              Stop generating
            </button>
          </div>
        )}

        <form id="chat-form" onSubmit={onSubmit} className="flex gap-2">
          <input
            value={input}
            onChange={handleInputChange}
            placeholder="Ask about any department or describe your need..."
            className="flex-1 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent disabled:opacity-60"
            disabled={isLoading}
            autoFocus
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="bg-sky-600 hover:bg-sky-700 disabled:bg-slate-300 text-white w-12 h-12 rounded-xl flex items-center justify-center transition shrink-0"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
              />
            </svg>
          </button>
        </form>

        <p className="text-center text-xs text-slate-400 mt-3">
          Guidance only · Please confirm directions with hospital staff
        </p>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import LlmSelector from "./components/LlmSelector";

export default function Home() {
  const [issue, setIssue] = useState("");
  const [references, setReferences] = useState("");
  const [llm, setLlm] = useState("");
  const [chatInput, setChatInput] = useState("");
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };
  const handleDragLeave = () => setIsDragging(false);
  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleChatSubmit = (e) => {
    e?.preventDefault?.();
    if (!chatInput.trim()) return;
    // TODO: send chat message (e.g. to API)
    setChatInput("");
  };

  return (
    <div className="min-h-screen flex flex-col app-bg">
      {/* Header — dark bar, white text */}
      <header className="glass border-b border-[var(--card-border)] px-6 py-4 shadow-lg">
        <h1 className="text-xl font-semibold tracking-tight text-[var(--foreground)]">
          Issue Inspector
        </h1>
      </header>

      {/* Main content */}
      <main className="flex-1 flex flex-col lg:flex-row gap-6 p-6 max-w-7xl w-full mx-auto">
        {/* Left panel — main input */}
        <section className="flex-1 flex flex-col gap-4 min-w-0">
          <div
            className={`relative flex-1 min-h-[280px] rounded-2xl transition-all duration-200 input-surface ${
              isDragging ? "drag-active" : ""
            }`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            <textarea
              aria-label="Describe the issue to inspect"
              placeholder="Describe the issue to inspect, file references, images accepted…"
              value={issue}
              onChange={(e) => setIssue(e.target.value)}
              className="absolute inset-0 w-full h-full resize-none rounded-2xl bg-transparent p-4 text-[var(--input-text)] placeholder:text-[var(--input-placeholder)] focus:ring-0 border-0"
              rows={10}
            />
          </div>
          <form
            onSubmit={handleChatSubmit}
            className="flex gap-2 rounded-xl input-surface overflow-hidden border border-[var(--input-border)] focus-within:border-[var(--input-focus)] focus-within:shadow-[0_0_0_1px_var(--input-focus)]"
          >
            <input
              type="text"
              aria-label="Chat message"
              placeholder="Type your message…"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              className="flex-1 min-w-0 bg-transparent px-4 py-3.5 text-[var(--input-text)] placeholder:text-[var(--input-placeholder)] text-base focus:ring-0 focus:outline-none border-0"
            />
            <button
              type="submit"
              className="btn-primary shrink-0 px-5 py-3.5 text-base font-semibold rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={!chatInput.trim()}
            >
              Send
            </button>
          </form>
        </section>

        {/* Right panel — sidebar */}
        <aside className="w-full lg:w-80 flex flex-col gap-4 shrink-0">
          <div className="sidebar-panel rounded-2xl p-4">
            <LlmSelector value={llm} onChange={setLlm} />
          </div>
          <div className="sidebar-panel flex-1 min-h-[200px] flex flex-col rounded-2xl p-4">
            <label
              htmlFor="source-refs"
              className="mb-2 block text-sm font-medium text-[var(--foreground)]"
            >
              Source code references
            </label>
            <textarea
              id="source-refs"
              aria-label="Source code references"
              placeholder="Paste or type file paths, snippets…"
              value={references}
              onChange={(e) => setReferences(e.target.value)}
              className="input-surface-sidebar flex-1 min-h-[200px] w-full resize-y rounded-xl p-4 text-[var(--input-text)] placeholder:text-[var(--input-placeholder)] font-mono text-sm hover:border-[var(--accent-cyan)] focus:border-[var(--input-focus)] transition-all"
              rows={8}
            />
          </div>
        </aside>
      </main>

      {/* Footer — dark bar, muted text */}
      <footer className="glass border-t border-[var(--card-border)] px-6 py-4 text-center text-sm text-[var(--muted)]">
        © {new Date().getFullYear()}
      </footer>
    </div>
  );
}

"use client";

import { useState, useCallback } from "react";

const ADD_NEW_VALUE = "__add_new__";

const Chevron = () => (
  <svg
    className="pointer-events-none size-5 shrink-0 text-[var(--input-placeholder)]"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
    aria-hidden
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
  </svg>
);

export default function LlmSelector({ value, onChange }) {
  const [models, setModels] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ name: "", key: "", location: "" });

  const handleSelectChange = useCallback(
    (e) => {
      const next = e.target.value;
      if (next === ADD_NEW_VALUE) {
        setModalOpen(true);
        return;
      }
      onChange(next);
    },
    [onChange]
  );

  const closeModal = useCallback(() => {
    setModalOpen(false);
    setForm({ name: "", key: "", location: "" });
  }, []);

  const handleAddModel = useCallback(
    (e) => {
      e.preventDefault();
      const name = form.name?.trim();
      if (!name) return;
      const id = name.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");
      const newModel = {
        id: id || `model-${Date.now()}`,
        name,
        key: form.key?.trim() ?? "",
        location: form.location?.trim() ?? "",
      };
      setModels((prev) => [...prev, newModel]);
      onChange(newModel.id);
      closeModal();
    },
    [form, onChange, closeModal]
  );

  return (
    <>
      <label
        htmlFor="llm-select"
        className="mb-2 block text-sm font-medium text-[var(--foreground)]"
      >
        LLM selector
      </label>
      <div className="relative input-surface-sidebar rounded-xl hover:border-[var(--accent-cyan)] focus-within:border-[var(--input-focus)] focus-within:shadow-[0_0_0_1px_var(--input-focus)]">
        <select
          id="llm-select"
          aria-label="Choose LLM"
          value={value}
          onChange={handleSelectChange}
          className="w-full rounded-xl pl-4 pr-10 py-3 text-[var(--input-text)] bg-transparent cursor-pointer border-0 focus:ring-0 focus:outline-none transition-all [appearance:none]"
          style={{ WebkitAppearance: "none", MozAppearance: "none" }}
        >
          <option value="">Select model…</option>
          {models.map((m) => (
            <option key={m.id} value={m.id}>
              {m.name}
            </option>
          ))}
          <option value={ADD_NEW_VALUE}>Add a new model</option>
        </select>
        <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2">
          <Chevron />
        </span>
      </div>

      {modalOpen && (
        <AddModelModal
          form={form}
          setForm={setForm}
          onClose={closeModal}
          onSave={handleAddModel}
        />
      )}
    </>
  );
}

function AddModelModal({ form, setForm, onClose, onSave }) {
  const canSave = form.name?.trim();

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-model-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl bg-[var(--input-bg)] border border-[var(--input-border)] shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-5 border-b border-[var(--input-border)]">
          <h2 id="add-model-title" className="text-lg font-semibold text-[var(--input-text)]">
            Add a new model
          </h2>
        </div>
        <form onSubmit={onSave} className="p-5 space-y-4">
          <div>
            <label htmlFor="model-name" className="mb-1.5 block text-sm font-medium text-[var(--input-text)]">
              Model name
            </label>
            <input
              id="model-name"
              type="text"
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              placeholder="e.g. My Model gpt4.5-mini"
              className="input-surface w-full rounded-xl px-4 py-3 text-[var(--input-text)] placeholder:text-[var(--input-placeholder)]"
              autoFocus
            />
          </div>
          <div>
            <label htmlFor="model-key" className="mb-1.5 block text-sm font-medium text-[var(--input-text)]">
              Model key
            </label>
            <input
              id="model-key"
              type="password"
              autoComplete="off"
              value={form.key}
              onChange={(e) => setForm((f) => ({ ...f, key: e.target.value }))}
              placeholder="API key or identifier"
              className="input-surface w-full rounded-xl px-4 py-3 text-[var(--input-text)] placeholder:text-[var(--input-placeholder)]"
            />
          </div>
          <div>
            <label htmlFor="model-location" className="mb-1.5 block text-sm font-medium text-[var(--input-text)]">
              Model location
            </label>
            <input
              id="model-location"
              type="text"
              value={form.location}
              onChange={(e) => setForm((f) => ({ ...f, location: e.target.value }))}
              placeholder="URL or endpoint"
              className="input-surface w-full rounded-xl px-4 py-3 text-[var(--input-text)] placeholder:text-[var(--input-placeholder)]"
            />
          </div>
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-xl border border-[var(--input-border)] px-4 py-3 text-[var(--input-text)] font-medium hover:bg-[var(--input-bg)]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!canSave}
              className="btn-primary flex-1 rounded-xl px-4 py-3 font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Add model
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

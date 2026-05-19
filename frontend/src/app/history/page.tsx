"use client";

import { useEffect, useState } from "react";
import AuthGuard from "@/components/AuthGuard";
type TranslationHistory = {
  source_text: string;
  translated_text: string;
  source_language: string;
  target_language: string;
  status: string;
  source?: string;
  confidence?: number;
  created_at: string;
};

export default function HistoryPage() {
  const [history, setHistory] = useState<TranslationHistory[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("translation_history");
    if (saved) {
      setHistory(JSON.parse(saved));
    }
  }, []);

  const copyText = (text: string) => {
    navigator.clipboard.writeText(text);
    alert("Copied.");
  };

  const clearHistory = () => {
    localStorage.removeItem("translation_history");
    setHistory([]);
  };

  return (
  <AuthGuard>
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <section className="mx-auto max-w-6xl px-6 py-10">
        <div className="rounded-3xl bg-slate-900 p-8 text-white">
          <h1 className="text-4xl font-bold">Translation History</h1>
          <p className="mt-3 text-slate-300">
            Review previous hospital communication translations.
          </p>
        </div>

        <div className="mt-8 flex justify-end">
          <button
            onClick={clearHistory}
            className="rounded-2xl bg-red-600 px-5 py-3 font-semibold text-white"
          >
            Clear History
          </button>
        </div>

        <div className="mt-8 space-y-5">
          {history.length === 0 ? (
            <div className="rounded-3xl bg-white p-8 text-center shadow">
              <h2 className="text-2xl font-bold">No history yet</h2>
              <p className="mt-2 text-slate-500">
                Your translations will appear here.
              </p>
            </div>
          ) : (
            history.map((item, index) => (
              <div
                key={index}
                className="rounded-3xl bg-white p-6 shadow-lg shadow-slate-200"
              >
                <p className="text-sm font-bold text-blue-700">
                  {item.source_language} → {item.target_language}
                </p>

                <h3 className="mt-4 font-bold">Original</h3>
                <p className="mt-2 text-slate-600">{item.source_text}</p>

                <h3 className="mt-4 font-bold">Translation</h3>
                <p className="mt-2 text-2xl font-bold">
                  {item.translated_text}
                </p>

                <div className="mt-5 flex flex-wrap gap-3 text-sm">
                  <span className="rounded-full bg-blue-100 px-4 py-2 font-bold text-blue-700">
                    {item.status}
                  </span>
                  <span className="rounded-full bg-emerald-100 px-4 py-2 font-bold text-emerald-700">
                    Source: {item.source || "Unknown"}
                  </span>
                  <span className="rounded-full bg-amber-100 px-4 py-2 font-bold text-amber-700">
                    Confidence: {item.confidence ?? "N/A"}
                  </span>
                </div>

                <div className="mt-5 flex gap-3">
                  <button
                    onClick={() => copyText(item.translated_text)}
                    className="rounded-2xl bg-blue-700 px-5 py-3 font-semibold text-white"
                  >
                    Copy Translation
                  </button>
                </div>

                <p className="mt-4 text-xs text-slate-400">
                  {item.created_at}
                </p>
              </div>
            ))
          )}
        </div>
      </section>
    </main>
    </AuthGuard>
  );
}
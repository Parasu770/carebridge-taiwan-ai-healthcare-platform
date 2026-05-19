"use client";

import { useState } from "react";
import AuthGuard from "@/components/AuthGuard";
declare global {
  interface Window {
    SpeechRecognition: any;
    webkitSpeechRecognition: any;
  }
}

const languages = [
  "English",
  "Chinese",
  "Tamil",
  "Hindi",
  "Indonesian",
  "Vietnamese",
  "Japanese",
  "Korean",
];

const speechLanguageCodes: Record<string, string> = {
  English: "en-US",
  Chinese: "zh-TW",
  Tamil: "ta-IN",
  Hindi: "hi-IN",
  Indonesian: "id-ID",
  Vietnamese: "vi-VN",
  Japanese: "ja-JP",
  Korean: "ko-KR",
};

type TranslationResult = {
  source_text?: string;
  source_language?: string;
  target_language?: string;
  translated_text: string;
  pinyin: string;
  status: string;
  source?: string;
  confidence?: number;
  safety_note?: string;
};

export default function TranslationPage() {
  const [input, setInput] = useState("");
  const [sourceLanguage, setSourceLanguage] = useState("English");
  const [targetLanguage, setTargetLanguage] = useState("Chinese");
  const [result, setResult] = useState<TranslationResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [listening, setListening] = useState(false);

  const saveToHistory = (data: TranslationResult) => {
    const historyItem = {
      source_text: input,
      translated_text: data.translated_text,
      source_language: sourceLanguage,
      target_language: targetLanguage,
      status: data.status,
      source: data.source,
      confidence: data.confidence,
      created_at: new Date().toLocaleString(),
    };

    const oldHistory = JSON.parse(
      localStorage.getItem("translation_history") || "[]"
    );

    localStorage.setItem(
      "translation_history",
      JSON.stringify([historyItem, ...oldHistory])
    );
  };

  const translateMessage = async () => {
    if (!input.trim()) return;

    try {
      setLoading(true);

      const response = await fetch("http://localhost:8000/translate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          text: input,
          source_language: sourceLanguage,
          target_language: targetLanguage,
        }),
      });

      const data: TranslationResult = await response.json();

      setResult(data);
      saveToHistory(data);
    } catch (error) {
      console.error(error);
      alert("Backend translation connection failed.");
    } finally {
      setLoading(false);
    }
  };

  const startSpeechToText = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Speech recognition is not supported in this browser. Use Chrome.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = speechLanguageCodes[sourceLanguage] || "en-US";
    recognition.interimResults = false;
    recognition.continuous = false;

    setListening(true);

    recognition.onresult = (event: any) => {
      const spokenText = event.results[0][0].transcript;
      setInput(spokenText);
      setListening(false);
    };

    recognition.onerror = () => {
      setListening(false);
      alert("Speech recognition failed. Please try again.");
    };

    recognition.onend = () => {
      setListening(false);
    };

    recognition.start();
  };

  const speakTranslation = () => {
    if (!result?.translated_text) return;

    const utterance = new SpeechSynthesisUtterance(result.translated_text);
    utterance.lang = speechLanguageCodes[targetLanguage] || "en-US";
    utterance.rate = 0.9;

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  };

  const copyText = (text: string) => {
    navigator.clipboard.writeText(text);
    alert("Copied.");
  };

 return (
  <AuthGuard>
    
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <section className="mx-auto max-w-7xl px-6 py-10">
        <div className="rounded-3xl bg-emerald-700 p-8 text-white shadow-2xl shadow-emerald-200">
          <p className="text-sm font-bold uppercase tracking-widest text-emerald-100">
            Voice Medical Translation Center
          </p>

          <h1 className="mt-4 text-4xl font-bold md:text-6xl">
            Speak, translate, and listen.
          </h1>

          <p className="mt-5 max-w-3xl text-lg leading-8 text-emerald-100">
            Translate healthcare messages using text, speech input, spoken
            output, verified phrases, dataset retrieval, and AI fallback.
          </p>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl bg-white p-6 shadow-lg shadow-slate-200">
            <h2 className="text-2xl font-bold">Medical Voice Translator</h2>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <div>
                <label className="text-sm font-bold text-slate-600">
                  From
                </label>
                <select
                  value={sourceLanguage}
                  onChange={(e) => setSourceLanguage(e.target.value)}
                  className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-emerald-500"
                >
                  {languages.map((lang) => (
                    <option key={lang}>{lang}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-sm font-bold text-slate-600">
                  To
                </label>
                <select
                  value={targetLanguage}
                  onChange={(e) => setTargetLanguage(e.target.value)}
                  className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-emerald-500"
                >
                  {languages.map((lang) => (
                    <option key={lang}>{lang}</option>
                  ))}
                </select>
              </div>
            </div>

            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Speak or type your healthcare message..."
              className="mt-6 h-40 w-full resize-none rounded-3xl border border-slate-200 bg-slate-50 p-5 outline-none focus:border-emerald-500"
            />

            <div className="mt-5 flex flex-wrap gap-3">
              <button
                onClick={startSpeechToText}
                className="rounded-2xl border border-emerald-200 px-6 py-3 font-semibold text-emerald-700"
              >
                {listening ? "Listening..." : "🎙️ Speak"}
              </button>

              <button
                onClick={translateMessage}
                disabled={loading}
                className="rounded-2xl bg-emerald-700 px-8 py-3 font-semibold text-white shadow-lg shadow-emerald-200 disabled:opacity-60"
              >
                {loading ? "Translating..." : "Translate Message"}
              </button>
            </div>

            {result && (
              <div className="mt-6 rounded-3xl bg-emerald-50 p-5">
                <p className="text-sm font-bold text-emerald-700">
                  Translation Result
                </p>

                <h3 className="mt-3 text-2xl font-bold">
                  {result.translated_text}
                </h3>

                {result.pinyin && (
                  <p className="mt-2 text-slate-500">{result.pinyin}</p>
                )}

                <div className="mt-4 flex flex-wrap gap-3">
                  <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-bold text-blue-700">
                    Source: {result.source || "Unknown"}
                  </span>

                  <span className="rounded-full bg-emerald-100 px-4 py-2 text-sm font-bold text-emerald-700">
                    Confidence: {result.confidence ?? "N/A"}
                  </span>

                  <span className="rounded-full bg-amber-100 px-4 py-2 text-sm font-bold text-amber-700">
                    {result.status}
                  </span>
                </div>

                {result.safety_note && (
                  <p className="mt-4 text-sm leading-6 text-amber-700">
                    {result.safety_note}
                  </p>
                )}

                <div className="mt-5 flex flex-wrap gap-3">
                  <button
                    onClick={() => copyText(result.translated_text)}
                    className="rounded-2xl border border-emerald-200 px-5 py-3 font-semibold text-emerald-700"
                  >
                    Copy Translation
                  </button>

                  <button
                    onClick={speakTranslation}
                    className="rounded-2xl bg-emerald-700 px-5 py-3 font-semibold text-white"
                  >
                    🔊 Listen
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="rounded-3xl bg-white p-6 shadow-lg shadow-slate-200">
            <h2 className="text-2xl font-bold">How to Use</h2>

            <div className="mt-6 space-y-4">
              <InfoCard
                title="1. Choose language"
                text="Select the language you are speaking and the language you want to translate into."
              />
              <InfoCard
                title="2. Speak or type"
                text="Use the microphone button or type your hospital message manually."
              />
              <InfoCard
                title="3. Translate"
                text="The system first checks verified phrases, then dataset translation memory, then AI fallback."
              />
              <InfoCard
                title="4. Listen or copy"
                text="Play the translated message or copy it to show hospital staff."
              />
              <InfoCard
                title="5. Review history"
                text="All translations are saved locally in the Translation History page."
              />
            </div>

            <div className="mt-6 rounded-3xl bg-amber-50 p-5">
              <h3 className="font-bold text-amber-700">Safety Note</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Machine translation may not be perfect for medical situations.
                Confirm important details with hospital staff whenever possible.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
    </AuthGuard>
  );
}

function InfoCard({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
      <h3 className="font-bold text-slate-900">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
    </div>
  );
}
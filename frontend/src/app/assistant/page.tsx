"use client";

import { useEffect, useState } from "react";
import AuthGuard from "@/components/AuthGuard";
type HospitalRecommendation = {
  name: string;
  city: string;
  address: string;
  department: string;
  phone: string;
  website: string;
  google_maps: string;
  description: string;
  distance_km?: number;
};

type SmartAssistantResponse = {
  user_query: string;
  recommended_department: string;
  emergency_severity: string;
  department_reason: string;
  next_action: string;
  emergency_action: string;
  emergency_warning: string;
  doctor_message_english: string;
  doctor_message_chinese: string;
  doctor_message_pinyin: string;
  evidence_status: string;
  evidence_response: string;
  evidence_records: any[];
  safety_note: string;
  recommended_hospitals?: HospitalRecommendation[];
};

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
  data?: SmartAssistantResponse;
};

const defaultMessage: ChatMessage = {
  role: "assistant",
  content:
    "Hello 👋 I am CareBridge Taiwan.\nTell me what happened, and I will help with department guidance, emergency level, hospital communication, and evidence-based support.",
};

export default function AssistantPage() {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([defaultMessage]);

  useEffect(() => {
    const saved = localStorage.getItem("carebridge_chat_history");

    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setMessages(parsed);
        }
      } catch (err) {
        console.error("Failed to load chat history", err);
      }
    }
  }, []);

  const saveMessages = (updatedMessages: ChatMessage[]) => {
    localStorage.setItem(
      "carebridge_chat_history",
      JSON.stringify(updatedMessages)
    );
  };

  const clearChat = () => {
    localStorage.removeItem("carebridge_chat_history");
    setMessages([defaultMessage]);
  };

  const sendMessage = async () => {
    if (!query.trim()) return;

    const userText = query;
    setQuery("");

    setMessages((prev) => {
      const updated = [
        ...prev,
        {
          role: "user" as const,
          content: userText,
        },
      ];

      saveMessages(updated);
      return updated;
    });

    try {
      setLoading(true);

      const response = await fetch(
        "http://localhost:8000/smart-healthcare-assistant",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            query: userText,
          }),
        }
      );

      const data: SmartAssistantResponse = await response.json();

      let hospitals: HospitalRecommendation[] = [];

      try {
        let userLat = "";
        let userLng = "";

        try {
          const position = await new Promise<GeolocationPosition>(
            (resolve, reject) => {
              navigator.geolocation.getCurrentPosition(resolve, reject);
            }
          );

          userLat = position.coords.latitude.toString();
          userLng = position.coords.longitude.toString();
        } catch {
          console.log("Location permission denied or unavailable.");
        }

        const hospitalUrl = new URL(
          "http://localhost:8000/recommend-hospitals"
        );

        hospitalUrl.searchParams.set(
          "department",
          data.recommended_department || ""
        );

        hospitalUrl.searchParams.set(
          "severity",
          data.emergency_severity || ""
        );

        if (userLat && userLng) {
          hospitalUrl.searchParams.set("user_lat", userLat);
          hospitalUrl.searchParams.set("user_lng", userLng);
        }

        const hospitalResponse = await fetch(hospitalUrl.toString());
        const hospitalData = await hospitalResponse.json();

        hospitals = hospitalData.hospitals || [];
      } catch (err) {
        console.error("Hospital recommendation fetch failed", err);
      }

      data.recommended_hospitals = hospitals;

      const summary = `🏥 Recommended Department: ${
        data.recommended_department || "N/A"
      }

🚨 Emergency Severity: ${data.emergency_severity || "N/A"}

📋 Reason:
${data.department_reason || "N/A"}

➡️ Next Action:
${data.next_action || "N/A"}

🇹🇼 Chinese Doctor Message:
${data.doctor_message_chinese || "N/A"}

🔤 Pinyin:
${data.doctor_message_pinyin || "N/A"}

🛡️ Safety:
${data.safety_note || "N/A"}`;

      setMessages((prev) => {
        const updated = [
          ...prev,
          {
            role: "assistant" as const,
            content: summary,
            data,
          },
        ];

        saveMessages(updated);
        return updated;
      });
    } catch (error) {
      console.error(error);

      setMessages((prev) => {
        const updated = [
          ...prev,
          {
            role: "assistant" as const,
            content: "Backend connection failed. Please check FastAPI server.",
          },
        ];

        saveMessages(updated);
        return updated;
      });
    } finally {
      setLoading(false);
    }
  };

  const speakText = (text: string, lang = "zh-TW") => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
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

    <main className="min-h-screen bg-slate-100 text-slate-900">
      <div className="flex min-h-screen">
        <aside className="hidden w-80 flex-col bg-white p-6 shadow-xl lg:flex">
          <div>
            <h1 className="text-2xl font-bold text-blue-700">
              CareBridge Taiwan
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Smart Healthcare Assistant
            </p>
          </div>

          <div className="mt-10 space-y-4">
            <SideCard
              title="What I can help with"
              items={[
                "Department recommendation",
                "Emergency severity",
                "Mandarin doctor message",
                "Evidence-based guidance",
                "Hospital communication",
              ]}
            />

            <SideCard
              title="Example questions"
              items={[
                "I fell down and my ankle is swollen",
                "I have chest pain and breathing difficulty",
                "I have fever and cough",
                "My tooth is painful",
              ]}
            />
          </div>

          <div className="mt-auto rounded-3xl bg-red-50 p-5">
            <h3 className="font-bold text-red-700">Emergency Reminder</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              If symptoms are serious, sudden, or life-threatening, visit an
              emergency department immediately.
            </p>
          </div>
        </aside>

        <section className="flex h-screen flex-1 flex-col">
          <header className="border-b border-slate-200 bg-white px-6 py-5">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-3xl font-bold">
                  Smart Healthcare Chat
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Department + emergency + translation + evidence in one assistant
                </p>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={clearChat}
                  className="rounded-2xl border border-slate-300 px-4 py-3 text-sm font-semibold text-slate-700"
                >
                  Clear Chat
                </button>

                <a
                  href="/emergency"
                  className="rounded-2xl bg-red-600 px-5 py-3 font-semibold text-white shadow-lg shadow-red-200"
                >
                  Emergency Mode
                </a>
              </div>
            </div>
          </header>

          <div className="flex-1 overflow-y-auto px-6 py-6">
            <div className="mx-auto flex max-w-5xl flex-col gap-5">
              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`flex ${
                    message.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[85%] rounded-3xl px-5 py-4 shadow-sm ${
                      message.role === "user"
                        ? "bg-blue-700 text-white"
                        : "border border-slate-200 bg-white text-slate-800"
                    }`}
                  >
                    <p className="whitespace-pre-line text-sm leading-7">
                      {message.content}
                    </p>

                    {message.data && (
                      <div className="mt-5 space-y-4">
                        <div className="grid gap-3 md:grid-cols-2">
                          <InfoBox
                            title="Department"
                            value={message.data.recommended_department}
                          />
                          <InfoBox
                            title="Severity"
                            value={message.data.emergency_severity}
                          />
                          <InfoBox
                            title="Evidence Status"
                            value={message.data.evidence_status}
                          />
                          <InfoBox
                            title="Emergency Action"
                            value={message.data.emergency_action}
                          />
                        </div>

                        <div className="rounded-3xl bg-red-50 p-5">
                          <p className="text-sm font-bold text-red-700">
                            Doctor Communication Card
                          </p>
                          <h3 className="mt-3 text-2xl font-bold text-slate-900">
                            {message.data.doctor_message_chinese || "N/A"}
                          </h3>
                          <p className="mt-2 text-slate-600">
                            {message.data.doctor_message_pinyin || "N/A"}
                          </p>
                          <p className="mt-3 text-sm text-slate-700">
                            {message.data.doctor_message_english || "N/A"}
                          </p>

                          <div className="mt-4 flex flex-wrap gap-3">
                            <button
                              onClick={() =>
                                copyText(
                                  message.data?.doctor_message_chinese || ""
                                )
                              }
                              className="rounded-2xl border border-red-200 px-5 py-3 font-semibold text-red-700"
                            >
                              Copy Chinese
                            </button>

                            <button
                              onClick={() =>
                                speakText(
                                  message.data?.doctor_message_chinese || ""
                                )
                              }
                              className="rounded-2xl bg-red-600 px-5 py-3 font-semibold text-white"
                            >
                              🔊 Speak
                            </button>
                          </div>
                        </div>

                        <div className="rounded-3xl bg-blue-50 p-5">
                          <p className="text-sm font-bold text-blue-700">
                            Evidence-Based Response
                          </p>
                          <p className="mt-3 whitespace-pre-line text-sm leading-7 text-slate-700">
                            {message.data.evidence_response ||
                              "No evidence response available."}
                          </p>
                        </div>

                        {message.data.recommended_hospitals &&
                          message.data.recommended_hospitals.length > 0 && (
                            <div className="rounded-3xl bg-emerald-50 p-5">
                              <p className="text-sm font-bold text-emerald-700">
                                Recommended Hospitals
                              </p>

                              <div className="mt-4 grid gap-4">
                                {message.data.recommended_hospitals.map(
                                  (hospital, idx) => (
                                    <div
                                      key={idx}
                                      className="rounded-2xl border border-emerald-200 bg-white p-5"
                                    >
                                      <h3 className="text-xl font-bold text-slate-900">
                                        {hospital.name}
                                      </h3>

                                      <p className="mt-2 text-sm text-slate-600">
                                        {hospital.description}
                                      </p>

                                      <div className="mt-4 space-y-2 text-sm text-slate-700">
                                        <p>
                                          <span className="font-bold">
                                            Department:
                                          </span>{" "}
                                          {hospital.department}
                                        </p>

                                        <p>
                                          <span className="font-bold">
                                            City:
                                          </span>{" "}
                                          {hospital.city}
                                        </p>

                                        <p>
                                          <span className="font-bold">
                                            Address:
                                          </span>{" "}
                                          {hospital.address}
                                        </p>

                                        <p>
                                          <span className="font-bold">
                                            Phone:
                                          </span>{" "}
                                          {hospital.phone}
                                        </p>

                                        {hospital.distance_km !== null &&
                                          hospital.distance_km !== undefined && (
                                            <p>
                                              <span className="font-bold">
                                                Distance:
                                              </span>{" "}
                                              {hospital.distance_km} km from
                                              your location
                                            </p>
                                          )}
                                      </div>

                                      <div className="mt-5 flex flex-wrap gap-3">
                                        <a
                                          href={hospital.google_maps}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          className="rounded-2xl bg-emerald-700 px-5 py-3 font-semibold text-white"
                                        >
                                          Show on Map
                                        </a>

                                        <a
                                          href={hospital.website}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          className="rounded-2xl border border-emerald-200 px-5 py-3 font-semibold text-emerald-700"
                                        >
                                          Official Website
                                        </a>
                                      </div>
                                    </div>
                                  )
                                )}
                              </div>
                            </div>
                          )}
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {loading && (
                <div className="flex justify-start">
                  <div className="rounded-3xl border border-slate-200 bg-white px-5 py-4">
                    <p className="animate-pulse text-sm text-slate-500">
                      CareBridge is analyzing...
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="border-t border-slate-200 bg-white p-5">
            <div className="mx-auto flex max-w-5xl gap-4">
              <textarea
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    sendMessage();
                  }
                }}
                placeholder="Describe your symptoms or healthcare problem..."
                className="h-16 flex-1 resize-none rounded-2xl border border-slate-200 bg-slate-50 p-4 outline-none focus:border-blue-500"
              />

              <button
                onClick={sendMessage}
                disabled={loading}
                className="rounded-2xl bg-blue-700 px-8 font-semibold text-white shadow-lg shadow-blue-200 disabled:opacity-60"
              >
                Send
              </button>
            </div>
          </div>
        </section>
      </div>
    </main>
    </AuthGuard>
  );
}

function SideCard({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-3xl bg-slate-50 p-5">
      <h3 className="font-bold text-slate-900">{title}</h3>
      <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-600">
        {items.map((item) => (
          <li key={item}>• {item}</li>
        ))}
      </ul>
    </div>
  );
}

function InfoBox({ title, value }: { title: string; value?: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
      <p className="text-xs font-bold uppercase text-slate-500">{title}</p>
      <p className="mt-2 font-bold text-slate-900">{value || "N/A"}</p>
    </div>
  );
}
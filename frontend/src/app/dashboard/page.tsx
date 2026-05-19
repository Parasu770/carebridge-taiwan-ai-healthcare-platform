"use client";

import { useState } from "react";
import ChatMessage from "@/components/ChatMessage";

type AssistantResponse = {
  recommended_department?: string;
  emergency_severity?: string;
  department_reason?: string;
  department_next_action?: string;
  emergency_action?: string;
  emergency_warning?: string;
  doctor_message_english?: string;
  doctor_message_chinese?: string;
  doctor_message_pinyin?: string;
  safety_note?: string;
};

type Message = {
  role: "user" | "assistant";
  content: string;
};

export default function DashboardPage() {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);

  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Hello 👋\nI am your multilingual healthcare assistant for Taiwan.\nDescribe your symptoms or healthcare issue.",
    },
  ]);

  const analyzeSymptoms = async () => {
    if (!query.trim()) return;

    const userMessage: Message = {
      role: "user",
      content: query,
    };

    setMessages((prev) => [...prev, userMessage]);

    try {
      setLoading(true);

      const response = await fetch(
        "http://localhost:8000/healthcare-assistant",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            query: query,
          }),
        }
      );

      const data: AssistantResponse = await response.json();

      const assistantMessage = `
🏥 Recommended Department:
${data.recommended_department || "N/A"}

🚨 Emergency Severity:
${data.emergency_severity || "N/A"}

📋 Reason:
${data.department_reason || "N/A"}

➡️ Next Action:
${data.department_next_action || "N/A"}

⚠️ Emergency Action:
${data.emergency_action || "N/A"}

🩺 Emergency Warning:
${data.emergency_warning || "N/A"}

🌐 Doctor Message (English):
${data.doctor_message_english || "N/A"}

🇹🇼 Doctor Message (Chinese):
${data.doctor_message_chinese || "N/A"}

🔤 Pinyin:
${data.doctor_message_pinyin || "N/A"}

🛡️ Safety Note:
${data.safety_note || "N/A"}
`;

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: assistantMessage,
        },
      ]);

      setQuery("");
    } catch (error) {
      console.error(error);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "❌ Backend connection failed. Please check FastAPI server.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-100">
      <div className="flex">
        <aside className="hidden min-h-screen w-72 flex-col bg-white p-6 shadow-xl lg:flex">
          <div>
            <h1 className="text-2xl font-bold text-blue-700">
              CareBridge Taiwan
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              AI Healthcare Assistant
            </p>
          </div>

          <nav className="mt-10 space-y-3">
            <SidebarItem title="Healthcare Assistant" active />
            <SidebarItem title="Emergency Help" />
            <SidebarItem title="Hospital Finder" />
            <SidebarItem title="Medical Translation" />
            <SidebarItem title="Conversation History" />
            <SidebarItem title="Profile Settings" />
          </nav>

          <div className="mt-auto rounded-3xl bg-blue-50 p-5">
            <h3 className="font-bold text-blue-700">Safety Notice</h3>

            <p className="mt-2 text-sm leading-6 text-slate-600">
              This system provides healthcare navigation support based on
              verified healthcare records.
            </p>
          </div>
        </aside>

        <section className="flex h-screen flex-1 flex-col">
          <div className="border-b border-slate-200 bg-white px-6 py-5">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-3xl font-bold text-slate-900">
                  Healthcare Assistant
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Multilingual healthcare support for Taiwan
                </p>
              </div>

              <button className="rounded-2xl bg-red-600 px-5 py-3 font-semibold text-white shadow-lg shadow-red-200">
                Emergency Mode
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto px-6 py-6">
            <div className="mx-auto flex max-w-4xl flex-col gap-5">
              {messages.map((message, index) => (
                <ChatMessage
                  key={index}
                  role={message.role}
                  message={message.content}
                />
              ))}

              {loading && (
                <div className="flex justify-start">
                  <div className="rounded-3xl border border-slate-200 bg-white px-5 py-4">
                    <p className="animate-pulse text-sm text-slate-500">
                      AI is analyzing symptoms...
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="border-t border-slate-200 bg-white p-5">
            <div className="mx-auto flex max-w-4xl gap-4">
              <textarea
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Describe your symptoms or healthcare issue..."
                className="h-16 flex-1 resize-none rounded-2xl border border-slate-200 bg-slate-50 p-4 outline-none focus:border-blue-500"
              />

              <button
                onClick={analyzeSymptoms}
                disabled={loading}
                className="rounded-2xl bg-blue-700 px-8 font-semibold text-white shadow-lg shadow-blue-200"
              >
                Send
              </button>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

function SidebarItem({
  title,
  active = false,
}: {
  title: string;
  active?: boolean;
}) {
  return (
    <button
      className={`w-full rounded-2xl px-4 py-3 text-left font-medium transition ${
        active
          ? "bg-blue-700 text-white shadow-lg shadow-blue-200"
          : "text-slate-600 hover:bg-slate-100"
      }`}
    >
      {title}
    </button>
  );
}
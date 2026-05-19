"use client";

const emergencyPhrases = [
  {
    title: "I need help immediately",
    english: "I need help immediately.",
    chinese: "我需要立即幫助。",
    pinyin: "Wǒ xūyào lìjí bāngzhù.",
  },
  {
    title: "Call an ambulance",
    english: "Please call an ambulance.",
    chinese: "請叫救護車。",
    pinyin: "Qǐng jiào jiùhùchē.",
  },
  {
    title: "I cannot breathe",
    english: "I cannot breathe.",
    chinese: "我不能呼吸。",
    pinyin: "Wǒ bùnéng hūxī.",
  },
  {
    title: "Chest pain",
    english: "I have severe chest pain.",
    chinese: "我胸口很痛。",
    pinyin: "Wǒ xiōngkǒu hěn tòng.",
  },
  {
    title: "Ankle injury",
    english: "I fell down and injured my ankle.",
    chinese: "我摔倒了，我的腳踝受傷了。",
    pinyin: "Wǒ shuāidǎo le, wǒ de jiǎohuái shòushāng le.",
  },
];

export default function EmergencyPage() {
  const copyText = (text: string) => {
    navigator.clipboard.writeText(text);
    alert("Copied for hospital staff.");
  };

  return (
    <main className="min-h-screen bg-red-50 text-slate-900">
      <section className="mx-auto max-w-6xl px-6 py-10">
        <div className="rounded-3xl bg-red-600 p-8 text-white shadow-2xl shadow-red-200">
          <p className="text-sm font-bold uppercase tracking-widest text-red-100">
            Emergency Mode
          </p>

          <h1 className="mt-4 text-4xl font-bold md:text-6xl">
            Show this page to hospital staff.
          </h1>

          <p className="mt-5 max-w-3xl text-lg leading-8 text-red-100">
            This page provides simple Mandarin emergency phrases for foreigners in Taiwan.
            Use it when communication is difficult during urgent healthcare situations.
          </p>

          <div className="mt-8 rounded-3xl bg-white p-6 text-slate-900">
            <p className="text-sm font-bold text-red-600">Most Important</p>

            <h2 className="mt-3 text-4xl font-bold">
              我需要立即幫助。
            </h2>

            <p className="mt-2 text-lg text-slate-600">
              Wǒ xūyào lìjí bāngzhù.
            </p>

            <p className="mt-4 text-xl font-semibold">
              I need help immediately.
            </p>

            <button
              onClick={() => copyText("我需要立即幫助。")}
              className="mt-6 rounded-2xl bg-red-600 px-6 py-3 font-bold text-white"
            >
              Copy Mandarin Message
            </button>
          </div>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {emergencyPhrases.map((item) => (
            <div
              key={item.title}
              className="rounded-3xl bg-white p-6 shadow-lg shadow-red-100"
            >
              <p className="text-sm font-bold text-red-600">{item.title}</p>
              <h3 className="mt-3 text-2xl font-bold">{item.chinese}</h3>
              <p className="mt-2 text-slate-500">{item.pinyin}</p>
              <p className="mt-4 font-medium">{item.english}</p>

              <button
                onClick={() => copyText(item.chinese)}
                className="mt-5 rounded-2xl border border-red-200 px-5 py-3 font-semibold text-red-600"
              >
                Copy
              </button>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-3xl bg-white p-6 shadow-lg shadow-red-100">
          <h2 className="text-2xl font-bold">Emergency Safety Reminder</h2>

          <p className="mt-4 leading-8 text-slate-600">
            If symptoms are serious, sudden, or life-threatening, visit the emergency
            department immediately or ask someone nearby to call emergency services.
            This system does not replace professional medical care.
          </p>
        </div>
      </section>
    </main>
  );
}
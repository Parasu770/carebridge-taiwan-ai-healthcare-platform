"use client";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-slate-100">
      <section className="bg-gradient-to-br from-blue-700 to-cyan-600 px-6 py-24 text-white">
        <div className="mx-auto max-w-6xl">
          <h1 className="text-5xl font-bold leading-tight">
            AI-Powered Multilingual Healthcare Navigation Platform
          </h1>

          <p className="mt-6 max-w-4xl text-lg leading-8 text-blue-100">
            CareBridge Taiwan is an intelligent multilingual healthcare
            assistant designed to help foreigners in Taiwan communicate with
            hospitals, understand medical situations, detect emergencies,
            receive healthcare guidance, and access reliable hospital
            recommendations using AI and multilingual medical translation.
          </p>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-8 lg:grid-cols-2">
            <InfoCard
              title="Project Problem"
              description="Foreign residents and international students in Taiwan often face language barriers while accessing healthcare services. Communication difficulties can delay emergency treatment, hospital navigation, and accurate symptom explanation."
            />

            <InfoCard
              title="Project Objective"
              description="The goal of this project is to create an AI-powered multilingual healthcare assistant that supports healthcare communication, emergency severity detection, multilingual translation, evidence-based healthcare guidance, and smart hospital recommendation."
            />
          </div>

          <div className="mt-16">
            <h2 className="text-4xl font-bold text-slate-900">
              Core System Modules
            </h2>

            <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              <FeatureCard
                title="Healthcare Assistant"
                description="AI-powered assistant that recommends healthcare departments and detects emergency severity levels."
              />

              <FeatureCard
                title="Medical Translation"
                description="Multilingual medical translation system supporting English, Chinese, Tamil, Indonesian, Vietnamese, Japanese, and Korean."
              />

              <FeatureCard
                title="Hospital Recommendation"
                description="Smart recommendation engine for nearby hospitals and emergency healthcare facilities in Taiwan."
              />

              <FeatureCard
                title="Evidence-Based Response"
                description="Healthcare guidance generated using verified healthcare datasets and retrieval-based evidence support."
              />

              <FeatureCard
                title="Safety Monitoring"
                description="Admin dashboard for monitoring emergency queries, translation risks, and low-confidence healthcare responses."
              />

              <FeatureCard
                title="Real-Time Analytics"
                description="Real-time analytics dashboard for tracking healthcare queries, emergency trends, and multilingual usage."
              />
            </div>
          </div>

          <div className="mt-20 rounded-3xl bg-white p-10 shadow-sm">
            <h2 className="text-4xl font-bold text-slate-900">
              AI & Technologies Used
            </h2>

            <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              <TechCard name="FastAPI" />
              <TechCard name="Next.js" />
              <TechCard name="Tailwind CSS" />
              <TechCard name="NLLB Translation Model" />
              <TechCard name="Vector Database" />
              <TechCard name="ChromaDB" />
              <TechCard name="Healthcare NLP" />
              <TechCard name="Retrieval-Augmented AI" />
            </div>
          </div>

          <div className="mt-20 grid gap-8 lg:grid-cols-2">
            <InfoCard
              title="Datasets Used"
              description="The system integrates multilingual healthcare datasets, hospital datasets, emergency healthcare records, verified translation datasets, and Taiwan healthcare information resources."
            />

            <InfoCard
              title="Project Novelty"
              description="This project combines multilingual healthcare translation, AI-powered healthcare navigation, emergency severity detection, evidence-based retrieval, and hospital recommendation into a unified intelligent healthcare ecosystem specifically designed for foreigners in Taiwan."
            />
          </div>

          <div className="mt-20 rounded-3xl bg-blue-700 p-10 text-white">
            <h2 className="text-4xl font-bold">
              Future Development
            </h2>

            <div className="mt-8 grid gap-5 md:grid-cols-2">
              <FutureCard text="Real hospital integration with appointment systems" />
              <FutureCard text="Speech-to-speech medical communication" />
              <FutureCard text="AI medical voice assistant" />
              <FutureCard text="Mobile application deployment" />
              <FutureCard text="Wearable emergency health monitoring" />
              <FutureCard text="Clinical healthcare deployment in Taiwan hospitals" />
            </div>
          </div>

          <div className="mt-20 rounded-3xl bg-white p-10 shadow-sm">
            <h2 className="text-4xl font-bold text-slate-900">
              Research Impact
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-600">
              This project demonstrates how AI, multilingual NLP, healthcare
              retrieval systems, and explainable healthcare assistance can be
              integrated to improve healthcare accessibility and communication
              for international residents and foreign patients in Taiwan.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

function InfoCard({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-3xl bg-white p-8 shadow-sm">
      <h3 className="text-2xl font-bold text-slate-900">
        {title}
      </h3>

      <p className="mt-5 text-lg leading-8 text-slate-600">
        {description}
      </p>
    </div>
  );
}

function FeatureCard({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-3xl bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <h3 className="text-2xl font-bold text-slate-900">
        {title}
      </h3>

      <p className="mt-4 leading-7 text-slate-600">
        {description}
      </p>
    </div>
  );
}

function TechCard({
  name,
}: {
  name: string;
}) {
  return (
    <div className="rounded-2xl bg-slate-100 px-6 py-5 text-center text-lg font-bold text-slate-800">
      {name}
    </div>
  );
}

function FutureCard({
  text,
}: {
  text: string;
}) {
  return (
    <div className="rounded-2xl bg-white/10 p-5 text-lg font-medium text-blue-50">
      {text}
    </div>
  );
}
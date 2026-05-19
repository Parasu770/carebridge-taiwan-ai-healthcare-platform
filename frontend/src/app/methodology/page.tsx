"use client";

const methodologySteps = [
  {
    title: "User Input & Healthcare Query",
    description:
      "Users interact with the platform through multilingual healthcare queries, symptom descriptions, translation requests, or emergency assistance requests.",
  },
  {
    title: "Multilingual Translation Layer",
    description:
      "The translation engine processes multilingual healthcare communication using verified translation datasets, vector search retrieval, and AI fallback translation models.",
  },
  {
    title: "Healthcare NLP Processing",
    description:
      "Natural Language Processing techniques analyze symptoms, healthcare intent, medical keywords, and emergency indicators from user queries.",
  },
  {
    title: "Emergency Severity Detection",
    description:
      "The system classifies healthcare situations into severity levels such as Low, Medium, High, and Critical using healthcare rule-based reasoning and AI-assisted logic.",
  },
  {
    title: "Department Recommendation",
    description:
      "Healthcare departments are recommended based on symptom analysis, emergency severity, and healthcare reasoning logic.",
  },
  {
    title: "Evidence-Based Retrieval",
    description:
      "Relevant healthcare evidence is retrieved from medical datasets and healthcare knowledge sources using retrieval-based AI techniques.",
  },
  {
    title: "Hospital Recommendation Engine",
    description:
      "The system identifies nearby hospitals, emergency centers, and healthcare facilities in Taiwan using hospital datasets and location-aware recommendation logic.",
  },
  {
    title: "Safety Monitoring & Analytics",
    description:
      "Admin dashboards monitor emergency queries, translation reliability, healthcare safety alerts, and real-time analytics for system monitoring.",
  },
];

export default function MethodologyPage() {
  return (
    <main className="min-h-screen bg-slate-100">
      <section className="bg-gradient-to-br from-purple-700 to-blue-700 px-6 py-24 text-white">
        <div className="mx-auto max-w-6xl">
          <h1 className="text-5xl font-bold">
            System Methodology & Architecture
          </h1>

          <p className="mt-6 max-w-4xl text-lg leading-8 text-purple-100">
            The CareBridge Taiwan platform combines multilingual NLP,
            healthcare AI, evidence retrieval systems, emergency reasoning,
            hospital recommendation, and real-time analytics into a unified
            healthcare assistance ecosystem.
          </p>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="rounded-3xl bg-white p-10 shadow-sm">
            <h2 className="text-4xl font-bold text-slate-900">
              Overall System Workflow
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-600">
              The platform processes multilingual healthcare queries through
              multiple AI-assisted stages including translation, healthcare NLP,
              emergency analysis, evidence retrieval, and hospital
              recommendation.
            </p>
          </div>

          <div className="mt-16 space-y-8">
            {methodologySteps.map((step, index) => (
              <div
                key={index}
                className="relative rounded-3xl bg-white p-8 shadow-sm"
              >
                <div className="absolute -left-3 top-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-700 text-xl font-bold text-white shadow-lg">
                  {index + 1}
                </div>

                <div className="ml-12">
                  <h3 className="text-3xl font-bold text-slate-900">
                    {step.title}
                  </h3>

                  <p className="mt-5 text-lg leading-8 text-slate-600">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-20 grid gap-8 lg:grid-cols-2">
            <MethodCard
              title="Translation Pipeline"
              description="The translation system combines verified multilingual healthcare datasets, vector database retrieval, translation memory systems, and AI fallback translation models to improve medical translation reliability."
            />

            <MethodCard
              title="Healthcare NLP Pipeline"
              description="Healthcare NLP modules analyze symptoms, healthcare intent, emergency indicators, and medical terminology to support intelligent healthcare navigation."
            />

            <MethodCard
              title="Retrieval-Augmented Generation"
              description="Evidence-based healthcare responses are generated using retrieval-based healthcare reasoning with medical datasets and healthcare records."
            />

            <MethodCard
              title="Emergency Detection Logic"
              description="Emergency severity detection identifies potentially dangerous medical situations and prioritizes emergency healthcare recommendations."
            />
          </div>

          <div className="mt-20 rounded-3xl bg-white p-10 shadow-sm">
            <h2 className="text-4xl font-bold text-slate-900">
              Technologies Used
            </h2>

            <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              <TechCard name="FastAPI Backend" />
              <TechCard name="Next.js Frontend" />
              <TechCard name="Tailwind CSS" />
              <TechCard name="NLLB Translation Model" />
              <TechCard name="Vector Search" />
              <TechCard name="ChromaDB" />
              <TechCard name="Healthcare NLP" />
              <TechCard name="Retrieval AI" />
            </div>
          </div>

          <div className="mt-20 rounded-3xl bg-purple-700 p-10 text-white">
            <h2 className="text-4xl font-bold">
              Research Contribution
            </h2>

            <div className="mt-8 grid gap-5 md:grid-cols-2">
              <ContributionCard text="Multilingual healthcare communication support" />
              <ContributionCard text="AI-assisted emergency healthcare guidance" />
              <ContributionCard text="Healthcare translation verification system" />
              <ContributionCard text="Evidence-based healthcare retrieval" />
              <ContributionCard text="Taiwan hospital recommendation ecosystem" />
              <ContributionCard text="Healthcare AI safety monitoring framework" />
            </div>
          </div>

          <div className="mt-20 rounded-3xl bg-white p-10 shadow-sm">
            <h2 className="text-4xl font-bold text-slate-900">
              Future Methodology Expansion
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-600">
              Future work includes speech-to-speech healthcare translation,
              wearable healthcare integration, real hospital API integration,
              AI voice assistants, and mobile healthcare deployment for
              international healthcare accessibility.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

function MethodCard({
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

function ContributionCard({
  text,
}: {
  text: string;
}) {
  return (
    <div className="rounded-2xl bg-white/10 p-5 text-lg font-medium text-purple-50">
      {text}
    </div>
  );
}
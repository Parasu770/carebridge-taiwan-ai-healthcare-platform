"use client";

const demoSteps = [
  {
    step: "Step 1",
    title: "User Login & Authentication",
    description:
      "Demonstrate user login and admin login functionality. Explain role-based access control and protected admin pages.",
  },
  {
    step: "Step 2",
    title: "Healthcare Assistant",
    description:
      "Ask healthcare questions such as chest pain, fever, headache, or breathing difficulty. Show department recommendation and emergency severity detection.",
  },
  {
    step: "Step 3",
    title: "Emergency Detection",
    description:
      "Demonstrate critical healthcare query detection using emergency symptom examples like chest pain and breathing difficulty.",
  },
  {
    step: "Step 4",
    title: "Medical Translation",
    description:
      "Translate healthcare phrases between English, Chinese, Tamil, Indonesian, Japanese, Korean, and Vietnamese using the multilingual translation system.",
  },
  {
    step: "Step 5",
    title: "Hospital Recommendation",
    description:
      "Show nearby hospital recommendation, emergency hospital support, Google Maps integration, and verified hospital information.",
  },
  {
    step: "Step 6",
    title: "Admin Hospital Management",
    description:
      "Demonstrate add/edit/delete hospital functionality and required-field validation inside the admin dashboard.",
  },
  {
    step: "Step 7",
    title: "Safety Monitoring Dashboard",
    description:
      "Explain healthcare AI safety monitoring including critical emergency logs, low-confidence translation warnings, and evidence alerts.",
  },
  {
    step: "Step 8",
    title: "Real-Time Analytics",
    description:
      "Demonstrate real-time analytics updates based on actual user activity and healthcare system usage.",
  },
  {
    step: "Step 9",
    title: "About / Dataset / Methodology Pages",
    description:
      "Explain project motivation, AI methodology, multilingual datasets, healthcare NLP pipeline, and research contribution.",
  },
];

export default function DemoGuidePage() {
  return (
    <main className="min-h-screen bg-slate-100">
      <section className="bg-gradient-to-br from-cyan-700 to-blue-700 px-6 py-24 text-white">
        <div className="mx-auto max-w-6xl">
          <h1 className="text-5xl font-bold">
            Project Demo & Presentation Guide
          </h1>

          <p className="mt-6 max-w-4xl text-lg leading-8 text-cyan-100">
            This page provides a complete walkthrough for demonstrating the
            CareBridge Taiwan platform during project evaluation, thesis
            defense, or professor presentation sessions.
          </p>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="rounded-3xl bg-white p-10 shadow-sm">
            <h2 className="text-4xl font-bold text-slate-900">
              Recommended Demo Flow
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-600">
              Follow the steps below during the live demonstration to explain
              the full capabilities of the multilingual healthcare AI system.
            </p>
          </div>

          <div className="mt-16 space-y-8">
            {demoSteps.map((item, index) => (
              <div
                key={index}
                className="relative rounded-3xl bg-white p-8 shadow-sm"
              >
                <div className="absolute -left-3 top-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-700 text-lg font-bold text-white shadow-lg">
                  {index + 1}
                </div>

                <div className="ml-16">
                  <div className="flex flex-wrap items-center gap-4">
                    <span className="rounded-2xl bg-cyan-100 px-4 py-2 text-sm font-bold text-cyan-700">
                      {item.step}
                    </span>

                    <h3 className="text-3xl font-bold text-slate-900">
                      {item.title}
                    </h3>
                  </div>

                  <p className="mt-5 text-lg leading-8 text-slate-600">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-20 grid gap-8 lg:grid-cols-2">
            <PresentationCard
              title="Suggested Healthcare Queries"
              items={[
                "I have chest pain and breathing difficulty",
                "I fell down and my ankle is swollen",
                "I have severe stomach pain",
                "I need to see a doctor",
                "Where is the nearest emergency hospital?",
              ]}
            />

            <PresentationCard
              title="Suggested Translation Demos"
              items={[
                "English → Chinese",
                "English → Tamil",
                "Chinese → English",
                "English → Indonesian",
                "English → Vietnamese",
              ]}
            />
          </div>

          <div className="mt-20 rounded-3xl bg-white p-10 shadow-sm">
            <h2 className="text-4xl font-bold text-slate-900">
              Key Research Contributions to Explain
            </h2>

            <div className="mt-10 grid gap-5 md:grid-cols-2">
              <ContributionCard text="AI-powered multilingual healthcare communication" />

              <ContributionCard text="Emergency severity detection and healthcare prioritization" />

              <ContributionCard text="Evidence-based healthcare retrieval system" />

              <ContributionCard text="Taiwan healthcare navigation support for foreigners" />

              <ContributionCard text="Healthcare AI safety monitoring dashboard" />

              <ContributionCard text="Real-time healthcare analytics system" />
            </div>
          </div>

          <div className="mt-20 rounded-3xl bg-cyan-700 p-10 text-white">
            <h2 className="text-4xl font-bold">
              Final Presentation Tips
            </h2>

            <div className="mt-8 grid gap-5 md:grid-cols-2">
              <TipCard text="Start with the real-world healthcare communication problem." />

              <TipCard text="Explain why foreigners face healthcare barriers in Taiwan." />

              <TipCard text="Demonstrate translation and emergency detection live." />

              <TipCard text="Show real-time analytics updating dynamically." />

              <TipCard text="Explain datasets and AI methodology clearly." />

              <TipCard text="Highlight future hospital deployment opportunities." />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function PresentationCard({
  title,
  items,
}: {
  title: string;
  items: string[];
}) {
  return (
    <div className="rounded-3xl bg-white p-8 shadow-sm">
      <h3 className="text-3xl font-bold text-slate-900">
        {title}
      </h3>

      <div className="mt-8 space-y-4">
        {items.map((item, index) => (
          <div
            key={index}
            className="rounded-2xl bg-slate-50 p-4 text-lg text-slate-700"
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}

function ContributionCard({
  text,
}: {
  text: string;
}) {
  return (
    <div className="rounded-2xl bg-slate-100 p-5 text-lg font-medium text-slate-700">
      {text}
    </div>
  );
}

function TipCard({
  text,
}: {
  text: string;
}) {
  return (
    <div className="rounded-2xl bg-white/10 p-5 text-lg font-medium text-cyan-50">
      {text}
    </div>
  );
}
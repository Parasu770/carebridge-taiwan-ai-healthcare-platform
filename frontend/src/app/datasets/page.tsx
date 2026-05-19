"use client";

const datasets = [
  {
    title: "MedQuAD",
    category: "Medical Question Answering",
    description:
      "MedQuAD is a healthcare question-answering dataset containing trusted medical information collected from NIH and healthcare organizations. It is used for evidence-based healthcare response generation.",
    usage:
      "Used for healthcare guidance and evidence-based AI responses.",
  },
  {
    title: "MediQA",
    category: "Medical NLP",
    description:
      "MediQA contains medical question-answering and healthcare reasoning tasks designed for clinical NLP research.",
    usage:
      "Used for healthcare NLP understanding and medical reasoning.",
  },
  {
    title: "OPUS / WikiMatrix",
    category: "Multilingual Translation",
    description:
      "Large multilingual translation datasets supporting multiple language pairs including English, Chinese, Tamil, Indonesian, Vietnamese, Japanese, and Korean.",
    usage:
      "Used for multilingual medical translation and communication.",
  },
  {
    title: "Taiwan Healthcare Dataset",
    category: "Healthcare Information",
    description:
      "Dataset containing healthcare-related information, healthcare navigation resources, and Taiwan medical support information.",
    usage:
      "Used for healthcare recommendation and Taiwan-specific guidance.",
  },
  {
    title: "Taiwan Hospital Dataset",
    category: "Hospital Information",
    description:
      "Structured hospital dataset containing hospital names, addresses, emergency levels, locations, websites, and healthcare support details.",
    usage:
      "Used for hospital recommendation and nearby hospital search.",
  },
  {
    title: "Emergency Hospital Dataset",
    category: "Emergency Healthcare",
    description:
      "Dataset focused on emergency healthcare facilities and emergency-capable hospitals in Taiwan.",
    usage:
      "Used for emergency severity support and emergency hospital recommendation.",
  },
  {
    title: "Verified Medical Translation Dataset",
    category: "Healthcare Translation",
    description:
      "Custom verified healthcare translation dataset containing medically validated multilingual healthcare phrases.",
    usage:
      "Used for safe healthcare translation and translation verification.",
  },
];

export default function DatasetsPage() {
  return (
    <main className="min-h-screen bg-slate-100">
      <section className="bg-gradient-to-br from-emerald-700 to-cyan-600 px-6 py-24 text-white">
        <div className="mx-auto max-w-6xl">
          <h1 className="text-5xl font-bold">
            Healthcare Datasets & AI Resources
          </h1>

          <p className="mt-6 max-w-4xl text-lg leading-8 text-emerald-100">
            CareBridge Taiwan is powered by multilingual healthcare datasets,
            medical NLP resources, hospital information systems, and
            evidence-based healthcare knowledge sources.
          </p>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-16 rounded-3xl bg-white p-10 shadow-sm">
            <h2 className="text-4xl font-bold text-slate-900">
              Dataset Overview
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-600">
              The project integrates multiple healthcare and multilingual
              datasets to support AI-powered healthcare communication,
              translation, emergency detection, evidence-based healthcare
              guidance, and hospital recommendation systems.
            </p>
          </div>

          <div className="grid gap-8">
            {datasets.map((dataset, index) => (
              <div
                key={index}
                className="rounded-3xl bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-3">
                      <h2 className="text-3xl font-bold text-slate-900">
                        {dataset.title}
                      </h2>

                      <span className="rounded-2xl bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-700">
                        {dataset.category}
                      </span>
                    </div>

                    <p className="mt-6 text-lg leading-8 text-slate-600">
                      {dataset.description}
                    </p>

                    <div className="mt-8 rounded-2xl bg-slate-50 p-5">
                      <p className="text-sm font-bold uppercase text-slate-500">
                        Project Usage
                      </p>

                      <p className="mt-3 text-base leading-7 text-slate-700">
                        {dataset.usage}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-20 rounded-3xl bg-blue-700 p-10 text-white">
            <h2 className="text-4xl font-bold">
              Why These Datasets Matter
            </h2>

            <div className="mt-10 grid gap-5 md:grid-cols-2">
              <BenefitCard text="Supports multilingual healthcare communication" />

              <BenefitCard text="Improves medical translation reliability" />

              <BenefitCard text="Enables evidence-based healthcare responses" />

              <BenefitCard text="Provides real Taiwan hospital information" />

              <BenefitCard text="Supports emergency healthcare guidance" />

              <BenefitCard text="Creates AI-driven healthcare accessibility for foreigners" />
            </div>
          </div>

          <div className="mt-20 rounded-3xl bg-white p-10 shadow-sm">
            <h2 className="text-4xl font-bold text-slate-900">
              AI Research Contribution
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-600">
              By combining multilingual datasets, healthcare NLP resources,
              translation memory systems, and Taiwan healthcare information,
              this project demonstrates how AI can improve healthcare
              accessibility and communication for international communities.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

function BenefitCard({
  text,
}: {
  text: string;
}) {
  return (
    <div className="rounded-2xl bg-white/10 p-5 text-lg font-medium text-emerald-50">
      {text}
    </div>
  );
}
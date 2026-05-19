import Link from "next/link";

const features = [
  {
    title: "Smart Healthcare Assistant",
    description:
      "Analyze symptoms, detect emergency severity, recommend departments, and generate hospital communication messages.",
  },
  {
    title: "Medical Translation",
    description:
      "Translate healthcare messages across multiple languages with verified translation memory and AI fallback.",
  },
  {
    title: "Hospital Recommendation",
    description:
      "Recommend nearby hospitals using department matching, emergency severity, and location-aware ranking.",
  },
  {
    title: "Emergency Mode",
    description:
      "Provide fast Mandarin emergency phrases and critical hospital communication support.",
  },
  {
    title: "Evidence-Based Guidance",
    description:
      "Retrieve healthcare responses from verified medical records and dataset-backed knowledge sources.",
  },
  {
    title: "Admin Analytics",
    description:
      "Monitor real-time platform usage, safety alerts, critical cases, and translation reliability.",
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-800 via-blue-700 to-cyan-600 px-6 py-24 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="rounded-full bg-white/10 px-5 py-2 text-sm font-bold uppercase tracking-widest text-blue-100 w-fit">
              AI Healthcare Navigation Platform
            </p>

            <h1 className="mt-8 text-5xl font-bold leading-tight md:text-7xl">
              CareBridge Taiwan
            </h1>

            <p className="mt-6 max-w-2xl text-xl leading-9 text-blue-100">
              A multilingual AI healthcare assistant that helps foreigners in
              Taiwan communicate with hospitals, detect emergencies, translate
              medical messages, and find nearby healthcare support.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/assistant"
                className="rounded-2xl bg-white px-7 py-4 font-bold text-blue-700 shadow-xl"
              >
                Start Assistant
              </Link>

              <Link
                href="/hospitals"
                className="rounded-2xl border border-white/30 px-7 py-4 font-bold text-white"
              >
                Find Hospital
              </Link>

              <Link
                href="/emergency"
                className="rounded-2xl bg-red-600 px-7 py-4 font-bold text-white shadow-xl shadow-red-900/20"
              >
                Emergency Help
              </Link>
            </div>
          </div>

          <div className="rounded-[2rem] bg-white/10 p-6 backdrop-blur">
            <div className="rounded-[1.5rem] bg-white p-6 text-slate-900 shadow-2xl">
              <div className="rounded-3xl bg-red-50 p-5">
                <p className="text-sm font-bold text-red-700">
                  Critical Example
                </p>
                <h3 className="mt-3 text-2xl font-bold">
                  I have chest pain and breathing difficulty
                </h3>
              </div>

              <div className="mt-5 grid gap-4 md:grid-cols-2">
                <PreviewCard title="Severity" value="Critical" />
                <PreviewCard title="Department" value="Emergency Medicine" />
                <PreviewCard title="Translation" value="我胸口痛，呼吸困難。" />
                <PreviewCard title="Nearest Hospital" value="8.4 km" />
              </div>

              <div className="mt-5 rounded-3xl bg-blue-50 p-5">
                <p className="font-bold text-blue-700">
                  Evidence-Based Safety
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  The system combines healthcare NLP, medical datasets,
                  emergency rules, translation memory, and hospital
                  recommendation logic.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <h2 className="text-4xl font-bold">
              One platform for healthcare communication, navigation, and safety.
            </h2>

            <p className="mt-5 text-lg leading-8 text-slate-600">
              CareBridge Taiwan integrates multilingual translation, symptom
              understanding, emergency detection, hospital navigation, voice
              support, analytics, and admin safety monitoring into one complete
              healthcare AI system.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="rounded-3xl bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                <h3 className="text-2xl font-bold">{feature.title}</h3>

                <p className="mt-4 leading-7 text-slate-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-4xl font-bold text-slate-900">
            How the system works
          </h2>

          <div className="mt-12 grid gap-6 lg:grid-cols-4">
            <WorkflowCard
              step="01"
              title="User enters symptoms"
              text="The user types or speaks a healthcare problem in their preferred language."
            />
            <WorkflowCard
              step="02"
              title="AI analyzes urgency"
              text="The system detects symptoms, severity level, and recommended department."
            />
            <WorkflowCard
              step="03"
              title="Translation + evidence"
              text="The platform generates hospital communication and retrieves verified evidence."
            />
            <WorkflowCard
              step="04"
              title="Hospital navigation"
              text="Nearby hospitals are ranked by department, severity, and distance."
            />
          </div>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-3">
          <ShowcaseCard
            title="For Foreign Patients"
            text="Translate symptoms, explain problems to doctors, and find hospitals quickly."
          />

          <ShowcaseCard
            title="For Admins"
            text="Manage hospital data, monitor safety logs, and analyze real-time usage."
          />

          <ShowcaseCard
            title="For Research"
            text="Demonstrates healthcare NLP, multilingual AI, translation memory, and evidence retrieval."
          />
        </div>
      </section>

      <section className="bg-slate-900 px-6 py-20 text-white">
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="text-5xl font-bold">
            Built for safer healthcare access in Taiwan.
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-300">
            CareBridge Taiwan supports international students, foreign workers,
            travelers, and residents by reducing language barriers in healthcare
            situations.
          </p>

          <div className="mt-10 flex justify-center gap-4">
            <Link
              href="/assistant"
              className="rounded-2xl bg-blue-600 px-8 py-4 font-bold text-white"
            >
              Try Assistant
            </Link>

            <Link
              href="/about"
              className="rounded-2xl border border-white/20 px-8 py-4 font-bold text-white"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

function PreviewCard({ title, value }: { title: string; value: string }) {
  return (
    <div className="rounded-2xl bg-slate-50 p-4">
      <p className="text-xs font-bold uppercase text-slate-500">{title}</p>
      <p className="mt-2 font-bold text-slate-900">{value}</p>
    </div>
  );
}

function WorkflowCard({
  step,
  title,
  text,
}: {
  step: string;
  title: string;
  text: string;
}) {
  return (
    <div className="rounded-3xl bg-slate-50 p-7">
      <p className="text-4xl font-bold text-blue-700">{step}</p>
      <h3 className="mt-5 text-xl font-bold">{title}</h3>
      <p className="mt-4 leading-7 text-slate-600">{text}</p>
    </div>
  );
}

function ShowcaseCard({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-3xl bg-white p-8 shadow-sm">
      <h3 className="text-2xl font-bold">{title}</h3>
      <p className="mt-4 leading-7 text-slate-600">{text}</p>
    </div>
  );
}
import AdminGuard from "@/components/AdminGuard";
export default function AdminPage() {
  return (
      <AdminGuard>
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="flex">
        <aside className="hidden min-h-screen w-72 bg-slate-900 p-6 lg:block">
          <h1 className="text-2xl font-bold text-red-400">Admin Panel</h1>
          <p className="mt-1 text-sm text-slate-400">CareBridge Taiwan</p>

          <nav className="mt-10 space-y-3">
            <AdminMenu title="Overview" active />
            <AdminMenu title="Users" />
            <AdminMenu title="Knowledge Base" />
            <AdminMenu title="Hospital Data" />
            <AdminMenu title="Safety Logs" />
            <AdminMenu title="Analytics" />
            <AdminMenu title="Dataset Upload" />
            <AdminMenu title="Settings" />
          </nav>
        </aside>

        <section className="flex-1 p-6 md:p-10">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-4xl font-bold">Admin Dashboard</h2>
              <p className="mt-2 text-slate-400">
                Manage verified healthcare knowledge, users, safety, and system data.
              </p>
            </div>

            <button className="rounded-2xl bg-red-600 px-6 py-3 font-semibold shadow-lg shadow-red-900/40">
              Review Safety Alerts
            </button>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            <StatCard title="Users" value="128" />
            <StatCard title="Knowledge Records" value="16.4K" />
            <StatCard title="Languages" value="10+" />
            <StatCard title="Unsafe Queries" value="12" />
          </div>

          <div className="mt-10 grid gap-6 xl:grid-cols-3">
            <div className="rounded-3xl bg-slate-900 p-6 xl:col-span-2">
              <h3 className="text-2xl font-bold">System Control Center</h3>
              <p className="mt-2 text-slate-400">
                Admin-only tools for maintaining verified healthcare content.
              </p>

              <div className="mt-6 grid gap-4 md:grid-cols-2">
                <AdminFeature
                  title="Knowledge Base Management"
                  text="Add, review, or update verified healthcare records used by the RAG system."
                />
                <AdminFeature
                  title="Hospital Data Management"
                  text="Maintain Taiwan hospital names, addresses, contacts, and emergency levels."
                />
                <AdminFeature
                  title="Safety Monitoring"
                  text="Review rejected queries, weak evidence matches, and unsafe user inputs."
                />
                <AdminFeature
                  title="Dataset Upload"
                  text="Upload official open-source healthcare datasets for controlled processing."
                />
              </div>
            </div>

            <div className="rounded-3xl bg-slate-900 p-6">
              <h3 className="text-2xl font-bold">Safety Queue</h3>

              <div className="mt-6 space-y-4">
                <SafetyItem
                  level="High"
                  text="Query rejected due to insufficient verified evidence."
                />
                <SafetyItem
                  level="Medium"
                  text="Weak retrieval confidence detected."
                />
                <SafetyItem
                  level="Low"
                  text="New symptom phrase requires admin review."
                />
              </div>
            </div>
          </div>

          <div className="mt-10 rounded-3xl bg-slate-900 p-6">
            <h3 className="text-2xl font-bold">Admin Responsibilities</h3>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              <Responsibility text="Only approve official or verified healthcare records." />
              <Responsibility text="Do not allow unverified medical advice into the knowledge base." />
              <Responsibility text="Monitor hallucination risk and rejected medical queries." />
            </div>
          </div>
        </section>
      </div>
    </main>
    </AdminGuard>
  );
}

function AdminMenu({ title, active = false }: { title: string; active?: boolean }) {
  return (
    <button
      className={`w-full rounded-2xl px-4 py-3 text-left font-medium ${
        active
          ? "bg-red-600 text-white shadow-lg shadow-red-900/40"
          : "text-slate-400 hover:bg-slate-800 hover:text-white"
      }`}
    >
      {title}
    </button>
  );
}

function StatCard({ title, value }: { title: string; value: string }) {
  return (
    <div className="rounded-3xl bg-slate-900 p-6 shadow-lg shadow-black/20">
      <p className="text-sm font-semibold text-slate-400">{title}</p>
      <h3 className="mt-3 text-4xl font-bold">{value}</h3>
    </div>
  );
}

function AdminFeature({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-950 p-5">
      <h4 className="text-lg font-bold">{title}</h4>
      <p className="mt-3 text-sm leading-6 text-slate-400">{text}</p>
    </div>
  );
}

function SafetyItem({ level, text }: { level: string; text: string }) {
  const color =
    level === "High"
      ? "text-red-400"
      : level === "Medium"
      ? "text-amber-400"
      : "text-green-400";

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-950 p-4">
      <p className={`text-sm font-bold ${color}`}>{level}</p>
      <p className="mt-2 text-sm leading-6 text-slate-400">{text}</p>
    </div>
  );
}

function Responsibility({ text }: { text: string }) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-950 p-5 text-sm leading-6 text-slate-300">
      {text}
    </div>
  );
}
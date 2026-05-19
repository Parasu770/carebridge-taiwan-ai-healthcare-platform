"use client";

import { useEffect, useState } from "react";
import AdminGuard from "@/components/AdminGuard";

import {
  BarChart3,
  Globe2,
  Hospital,
  ShieldAlert,
  Users,
} from "lucide-react";

type AnalyticsSummary = {
  total_queries: number;
  total_translations: number;
  critical_cases: number;
  department_usage: Record<string, number>;
  translation_sources: Record<string, number>;
  recent_logs: {
    timestamp: string;
    event_type: string;
    payload: Record<string, any>;
  }[];
};

export default function AnalyticsPage() {
  const [analytics, setAnalytics] = useState<AnalyticsSummary | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:8000/analytics-summary")
      .then((res) => res.json())
      .then((data) => {
        setAnalytics(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <main className="min-h-screen bg-slate-100 p-6">
        <div className="rounded-3xl bg-white p-10 text-center">
          Loading real-time analytics...
        </div>
      </main>
    );
  }

  const departmentEntries = Object.entries(
    analytics?.department_usage || {}
  );

  const translationEntries = Object.entries(
    analytics?.translation_sources || {}
  );

  return (
      <AdminGuard>
    <main className="min-h-screen bg-slate-100 p-6">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-slate-900">
              Real-Time Analytics Dashboard
            </h1>

            <p className="mt-2 text-slate-600">
              Live platform usage from assistant queries, translations, critical
              cases, and healthcare navigation activity.
            </p>
          </div>

          <button
            onClick={() => window.location.reload()}
            className="rounded-2xl bg-blue-700 px-6 py-4 font-semibold text-white shadow-lg shadow-blue-200"
          >
            Refresh Analytics
          </button>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Assistant Queries"
            value={analytics?.total_queries || 0}
            icon={<Users className="h-7 w-7" />}
            color="blue"
          />

          <StatCard
            title="Translations"
            value={analytics?.total_translations || 0}
            icon={<Globe2 className="h-7 w-7" />}
            color="emerald"
          />

          <StatCard
            title="Hospital Recommendations"
            value={analytics?.total_queries || 0}
            icon={<Hospital className="h-7 w-7" />}
            color="purple"
          />

          <StatCard
            title="Critical Cases"
            value={analytics?.critical_cases || 0}
            icon={<ShieldAlert className="h-7 w-7" />}
            color="red"
          />
        </div>

        <div className="mt-8 grid gap-6 xl:grid-cols-2">
          <ChartCard
            title="Most Recommended Departments"
            icon={<BarChart3 className="h-6 w-6 text-blue-700" />}
            entries={departmentEntries}
            color="blue"
          />

          <ChartCard
            title="Translation Source Usage"
            icon={<Globe2 className="h-6 w-6 text-emerald-700" />}
            entries={translationEntries}
            color="emerald"
          />
        </div>

        <div className="mt-8 rounded-3xl bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-bold text-slate-900">
            Recent System Activity
          </h2>

          <div className="mt-6 grid gap-4">
            {(analytics?.recent_logs || []).length === 0 ? (
              <p className="text-slate-500">No activity yet.</p>
            ) : (
              analytics?.recent_logs
                .slice()
                .reverse()
                .map((log, index) => (
                  <div
                    key={index}
                    className="rounded-2xl border border-slate-200 bg-slate-50 p-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-bold text-blue-700">
                        {log.event_type}
                      </span>

                      <p className="text-sm text-slate-500">
                        {log.timestamp}
                      </p>
                    </div>

                    <pre className="mt-4 overflow-x-auto whitespace-pre-wrap rounded-2xl bg-white p-4 text-sm text-slate-700">
                      {JSON.stringify(log.payload, null, 2)}
                    </pre>
                  </div>
                ))
            )}
          </div>
        </div>
      </div>
    </main>
    </AdminGuard>
  );
}

function StatCard({
  title,
  value,
  icon,
  color,
}: {
  title: string;
  value: number;
  icon: React.ReactNode;
  color: "blue" | "emerald" | "purple" | "red";
}) {
  const colorMap = {
    blue: "bg-blue-100 text-blue-700",
    emerald: "bg-emerald-100 text-emerald-700",
    purple: "bg-purple-100 text-purple-700",
    red: "bg-red-100 text-red-700",
  };

  return (
    <div className="rounded-3xl bg-white p-6 shadow-sm">
      <div className={`inline-flex rounded-2xl p-4 ${colorMap[color]}`}>
        {icon}
      </div>

      <h2 className="mt-5 text-4xl font-bold text-slate-900">
        {value}
      </h2>

      <p className="mt-2 text-slate-500">{title}</p>
    </div>
  );
}

function ChartCard({
  title,
  icon,
  entries,
  color,
}: {
  title: string;
  icon: React.ReactNode;
  entries: [string, number][];
  color: "blue" | "emerald";
}) {
  const max = Math.max(...entries.map(([, value]) => value), 1);
  const barColor = color === "blue" ? "bg-blue-700" : "bg-emerald-600";

  return (
    <div className="rounded-3xl bg-white p-6 shadow-sm">
      <div className="flex items-center gap-3">
        {icon}
        <h2 className="text-2xl font-bold text-slate-900">{title}</h2>
      </div>

      <div className="mt-8 space-y-5">
        {entries.length === 0 ? (
          <p className="text-slate-500">No data yet.</p>
        ) : (
          entries.map(([label, value]) => (
            <div key={label}>
              <div className="mb-2 flex items-center justify-between">
                <p className="font-semibold text-slate-700">{label}</p>
                <p className="text-sm text-slate-500">{value}</p>
              </div>

              <div className="h-4 overflow-hidden rounded-full bg-slate-100">
                <div
                  className={`h-full rounded-full ${barColor}`}
                  style={{
                    width: `${(value / max) * 100}%`,
                  }}
                />
              </div>
            </div>
          ))
        )}
      </div>
    </div>
    
  );
  
}
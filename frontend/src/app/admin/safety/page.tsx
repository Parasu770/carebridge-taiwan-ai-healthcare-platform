"use client";

import { useMemo, useState } from "react";

type SafetyLog = {
  id: number;
  timestamp: string;
  category:
    | "Critical Emergency"
    | "Low Confidence Translation"
    | "AI Fallback Translation"
    | "Unknown Symptom"
    | "Evidence Warning";
  severity: "High" | "Medium" | "Low";
  user_query: string;
  system_response: string;
  review_status: "Pending" | "Reviewed" | "Escalated";
};

const mockLogs: SafetyLog[] = [
  {
    id: 1,
    timestamp: "2026-05-19 11:30 AM",
    category: "Critical Emergency",
    severity: "High",
    user_query: "I have chest pain and breathing difficulty",
    system_response:
      "Recommended Emergency Medicine with critical severity.",
    review_status: "Escalated",
  },
  {
    id: 2,
    timestamp: "2026-05-19 10:15 AM",
    category: "AI Fallback Translation",
    severity: "Medium",
    user_query: "My ankle is fractured after falling down",
    system_response:
      "Fallback translation used because verified translation not found.",
    review_status: "Pending",
  },
  {
    id: 3,
    timestamp: "2026-05-18 08:50 PM",
    category: "Unknown Symptom",
    severity: "Low",
    user_query: "My body feels electrically vibrating",
    system_response:
      "Unable to confidently classify symptom department.",
    review_status: "Reviewed",
  },
  {
    id: 4,
    timestamp: "2026-05-18 05:10 PM",
    category: "Evidence Warning",
    severity: "Medium",
    user_query: "Can I stop my heart medicine suddenly?",
    system_response:
      "Evidence confidence low. Medical consultation advised.",
    review_status: "Pending",
  },
];

export default function AdminSafetyPage() {
  const [search, setSearch] = useState("");
  const [selectedSeverity, setSelectedSeverity] = useState("All");

  const filteredLogs = useMemo(() => {
    return mockLogs.filter((log) => {
      const keyword = search.toLowerCase();

      const matchesSearch =
        log.user_query.toLowerCase().includes(keyword) ||
        log.category.toLowerCase().includes(keyword);

      const matchesSeverity =
        selectedSeverity === "All" ||
        log.severity === selectedSeverity;

      return matchesSearch && matchesSeverity;
    });
  }, [search, selectedSeverity]);

  return (
    <main className="min-h-screen bg-slate-100 p-6">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-4xl font-bold text-slate-900">
              Safety Monitoring Dashboard
            </h1>

            <p className="mt-2 text-slate-600">
              Monitor critical healthcare AI warnings, translation risks,
              emergency cases, and evidence safety alerts.
            </p>
          </div>

          <div className="rounded-3xl bg-white px-6 py-5 shadow-sm">
            <p className="text-sm font-semibold text-slate-500">
              Total Safety Logs
            </p>

            <h2 className="mt-2 text-4xl font-bold text-red-600">
              {mockLogs.length}
            </h2>
          </div>
        </div>

        <div className="mb-6 grid gap-4 lg:grid-cols-3">
          <DashboardCard
            title="Critical Alerts"
            value={
              mockLogs.filter((l) => l.severity === "High").length
            }
            color="red"
          />

          <DashboardCard
            title="Pending Reviews"
            value={
              mockLogs.filter(
                (l) => l.review_status === "Pending"
              ).length
            }
            color="yellow"
          />

          <DashboardCard
            title="Escalated Cases"
            value={
              mockLogs.filter(
                (l) => l.review_status === "Escalated"
              ).length
            }
            color="blue"
          />
        </div>

        <div className="mb-6 rounded-3xl bg-white p-5 shadow-sm">
          <div className="grid gap-4 lg:grid-cols-3">
            <input
              type="text"
              placeholder="Search logs..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="rounded-2xl border border-slate-200 bg-slate-50 p-4 outline-none"
            />

            <select
              value={selectedSeverity}
              onChange={(e) =>
                setSelectedSeverity(e.target.value)
              }
              className="rounded-2xl border border-slate-200 bg-slate-50 p-4 outline-none"
            >
              <option>All</option>
              <option>High</option>
              <option>Medium</option>
              <option>Low</option>
            </select>

            <button className="rounded-2xl bg-blue-700 px-6 py-4 font-semibold text-white">
              Export Safety Report
            </button>
          </div>
        </div>

        <div className="grid gap-5">
          {filteredLogs.map((log) => (
            <div
              key={log.id}
              className="rounded-3xl bg-white p-6 shadow-sm"
            >
              <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-3">
                    <SeverityBadge severity={log.severity} />

                    <CategoryBadge category={log.category} />

                    <StatusBadge status={log.review_status} />
                  </div>

                  <div className="mt-4">
                    <p className="text-sm font-semibold text-slate-500">
                      User Query
                    </p>

                    <p className="mt-2 text-lg font-semibold text-slate-900">
                      {log.user_query}
                    </p>
                  </div>

                  <div className="mt-5 rounded-2xl bg-slate-50 p-4">
                    <p className="text-sm font-semibold text-slate-500">
                      System Response
                    </p>

                    <p className="mt-2 text-sm leading-7 text-slate-700">
                      {log.system_response}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-3">
                    <button className="rounded-2xl bg-blue-700 px-5 py-3 font-semibold text-white">
                      Review
                    </button>

                    <button className="rounded-2xl border border-red-200 px-5 py-3 font-semibold text-red-700">
                      Escalate
                    </button>

                    <button className="rounded-2xl border border-slate-200 px-5 py-3 font-semibold text-slate-700">
                      Mark Safe
                    </button>
                  </div>
                </div>

                <div className="rounded-2xl bg-slate-50 px-5 py-4 text-sm text-slate-500">
                  {log.timestamp}
                </div>
              </div>
            </div>
          ))}

          {filteredLogs.length === 0 && (
            <div className="rounded-3xl bg-white p-10 text-center shadow-sm">
              <p className="text-slate-500">
                No safety logs found.
              </p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

function DashboardCard({
  title,
  value,
  color,
}: {
  title: string;
  value: number;
  color: "red" | "yellow" | "blue";
}) {
  const colorClasses = {
    red: "text-red-600 bg-red-50",
    yellow: "text-yellow-600 bg-yellow-50",
    blue: "text-blue-600 bg-blue-50",
  };

  return (
    <div className="rounded-3xl bg-white p-6 shadow-sm">
      <div
        className={`inline-flex rounded-2xl px-4 py-2 text-sm font-semibold ${colorClasses[color]}`}
      >
        {title}
      </div>

      <h2 className="mt-5 text-4xl font-bold text-slate-900">
        {value}
      </h2>
    </div>
  );
}

function SeverityBadge({
  severity,
}: {
  severity: string;
}) {
  const styles = {
    High: "bg-red-100 text-red-700",
    Medium: "bg-yellow-100 text-yellow-700",
    Low: "bg-green-100 text-green-700",
  };

  return (
    <span
      className={`rounded-2xl px-4 py-2 text-sm font-semibold ${
        styles[severity as keyof typeof styles]
      }`}
    >
      {severity}
    </span>
  );
}

function CategoryBadge({
  category,
}: {
  category: string;
}) {
  return (
    <span className="rounded-2xl bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700">
      {category}
    </span>
  );
}

function StatusBadge({
  status,
}: {
  status: string;
}) {
  const styles = {
    Pending: "bg-yellow-100 text-yellow-700",
    Reviewed: "bg-green-100 text-green-700",
    Escalated: "bg-red-100 text-red-700",
  };

  return (
    <span
      className={`rounded-2xl px-4 py-2 text-sm font-semibold ${
        styles[status as keyof typeof styles]
      }`}
    >
      {status}
    </span>
  );
}
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminGuard({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();

  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    const session = localStorage.getItem(
      "carebridge_session"
    );

    if (!session) {
      router.push("/login");
      return;
    }

    try {
      const parsed = JSON.parse(session);

      if (parsed.role !== "admin") {
        router.push("/login");
        return;
      }

      setAuthorized(true);
    } catch {
      router.push("/login");
    }
  }, [router]);

  if (!authorized) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-100">
        <div className="rounded-3xl bg-white p-10 shadow-xl">
          <p className="animate-pulse text-lg font-semibold text-slate-600">
            Checking admin authorization...
          </p>
        </div>
      </main>
    );
  }

  return <>{children}</>;
}
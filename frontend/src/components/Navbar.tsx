"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";

type SessionUser = {
  name: string;
  email: string;
  role: "user" | "admin";
};

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();

  const [session, setSession] = useState<SessionUser | null>(
    null
  );

  useEffect(() => {
    const stored = localStorage.getItem(
      "carebridge_session"
    );

    if (stored) {
      setSession(JSON.parse(stored));
    }
  }, [pathname]);

  const logout = () => {
    localStorage.removeItem("carebridge_session");

    router.push("/login");
  };

  const isAdmin = session?.role === "admin";

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link
          href="/"
          className="text-2xl font-bold text-blue-700"
        >
          CareBridge Taiwan
        </Link>

        <div className="hidden items-center gap-6 lg:flex">
          <NavLink
            href="/assistant"
            label="Assistant"
            pathname={pathname}
          />

          <NavLink
            href="/translation"
            label="Translation"
            pathname={pathname}
          />

          <NavLink
            href="/hospitals"
            label="Hospitals"
            pathname={pathname}
          />

          <NavLink
            href="/emergency"
            label="Emergency"
            pathname={pathname}
          />

          {isAdmin && (
            <>
              <NavLink
                href="/admin/hospitals"
                label="Admin Hospitals"
                pathname={pathname}
              />

              <NavLink
                href="/admin/safety"
                label="Safety"
                pathname={pathname}
              />

              <NavLink
                href="/admin/analytics"
                label="Analytics"
                pathname={pathname}
              />
            </>
          )}
        </div>

        <div className="flex items-center gap-4">
          {session ? (
            <>
              <div className="hidden rounded-2xl bg-slate-100 px-4 py-2 lg:block">
                <p className="text-sm font-bold text-slate-800">
                  {session.name}
                </p>

                <p className="text-xs text-slate-500">
                  {session.role}
                </p>
              </div>

              <button
                onClick={logout}
                className={`rounded-2xl px-5 py-3 font-semibold text-white ${
                  isAdmin
                    ? "bg-red-600 hover:bg-red-700"
                    : "bg-blue-700 hover:bg-blue-800"
                }`}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="rounded-2xl border border-slate-300 px-5 py-3 font-semibold text-slate-700 hover:bg-slate-100"
              >
                Login
              </Link>

              <Link
                href="/register"
                className="rounded-2xl bg-blue-700 px-5 py-3 font-semibold text-white hover:bg-blue-800"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

function NavLink({
  href,
  label,
  pathname,
}: {
  href: string;
  label: string;
  pathname: string;
}) {
  const active = pathname === href;

  return (
    <Link
      href={href}
      className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
        active
          ? "bg-blue-100 text-blue-700"
          : "text-slate-600 hover:bg-slate-100"
      }`}
    >
      {label}
    </Link>
  );
}
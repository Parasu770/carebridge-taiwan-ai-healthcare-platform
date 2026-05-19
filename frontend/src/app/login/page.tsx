"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

type User = {
  name: string;
  email: string;
  password: string;
  role: "user" | "admin";
};

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"user" | "admin">("user");
  const [error, setError] = useState("");

  const handleLogin = () => {
    setError("");

    const savedUsers: User[] = JSON.parse(
      localStorage.getItem("carebridge_users") || "[]"
    );

    const defaultAdmin: User = {
      name: "Admin",
      email: "admin@carebridge.com",
      password: "admin123",
      role: "admin",
    };

    const allUsers = [...savedUsers, defaultAdmin];

    const matchedUser = allUsers.find(
      (user) =>
        user.email === email &&
        user.password === password &&
        user.role === role
    );

    if (!matchedUser) {
      setError("Invalid email, password, or role.");
      return;
    }

    localStorage.setItem(
      "carebridge_session",
      JSON.stringify({
        name: matchedUser.name,
        email: matchedUser.email,
        role: matchedUser.role,
        loggedInAt: new Date().toISOString(),
      })
    );

    if (matchedUser.role === "admin") {
      router.push("/admin");
    } else {
      router.push("/assistant");
    }
  };

  return (
    <main className="min-h-screen bg-slate-100 px-6 py-12">
      <div className="mx-auto grid max-w-6xl overflow-hidden rounded-3xl bg-white shadow-xl lg:grid-cols-2">
        <section className="bg-blue-700 p-10 text-white">
          <h1 className="text-4xl font-bold">CareBridge Taiwan</h1>
          <p className="mt-4 text-blue-100">
            Login to access multilingual healthcare navigation, translation,
            hospital recommendation, and admin monitoring.
          </p>

          <div className="mt-10 rounded-3xl bg-white/10 p-6">
            <p className="font-bold">Default Admin Login</p>
            <p className="mt-2 text-sm text-blue-100">
              Email: admin@carebridge.com
            </p>
            <p className="text-sm text-blue-100">Password: admin123</p>
          </div>
        </section>

        <section className="p-10">
          <h2 className="text-3xl font-bold text-slate-900">Login</h2>
          <p className="mt-2 text-slate-500">
            Select your role and continue.
          </p>

          <div className="mt-8 grid grid-cols-2 rounded-2xl bg-slate-100 p-1">
            <button
              onClick={() => setRole("user")}
              className={`rounded-xl py-3 font-semibold ${
                role === "user"
                  ? "bg-white text-blue-700 shadow"
                  : "text-slate-500"
              }`}
            >
              User
            </button>

            <button
              onClick={() => setRole("admin")}
              className={`rounded-xl py-3 font-semibold ${
                role === "admin"
                  ? "bg-white text-red-700 shadow"
                  : "text-slate-500"
              }`}
            >
              Admin
            </button>
          </div>

          <div className="mt-6 space-y-5">
            <Input
              label="Email"
              value={email}
              onChange={setEmail}
              type="email"
              placeholder="Enter email"
            />

            <Input
              label="Password"
              value={password}
              onChange={setPassword}
              type="password"
              placeholder="Enter password"
            />

            {error && (
              <p className="rounded-2xl bg-red-50 p-4 text-sm font-semibold text-red-700">
                {error}
              </p>
            )}

            <button
              onClick={handleLogin}
              className={`w-full rounded-2xl py-4 font-bold text-white ${
                role === "admin" ? "bg-red-600" : "bg-blue-700"
              }`}
            >
              Login as {role === "admin" ? "Admin" : "User"}
            </button>
          </div>

          <p className="mt-6 text-center text-sm text-slate-500">
            New user?{" "}
            <Link href="/register" className="font-bold text-blue-700">
              Create account
            </Link>
          </p>
        </section>
      </div>
    </main>
  );
}

function Input({
  label,
  value,
  onChange,
  type,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type: string;
  placeholder: string;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-slate-700">
        {label}
      </label>

      <input
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-2xl border border-slate-200 bg-slate-50 p-4 outline-none focus:border-blue-500"
      />
    </div>
  );
}
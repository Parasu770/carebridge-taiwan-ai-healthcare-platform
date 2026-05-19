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

export default function RegisterPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const handleRegister = () => {
    setError("");

    if (!name || !email || !password || !confirmPassword) {
      setError("Please fill all required fields.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    const savedUsers: User[] = JSON.parse(
      localStorage.getItem("carebridge_users") || "[]"
    );

    const userExists = savedUsers.some((user) => user.email === email);

    if (userExists) {
      setError("This email is already registered.");
      return;
    }

    const newUser: User = {
      name,
      email,
      password,
      role: "user",
    };

    localStorage.setItem(
      "carebridge_users",
      JSON.stringify([newUser, ...savedUsers])
    );

    localStorage.setItem(
      "carebridge_session",
      JSON.stringify({
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
        loggedInAt: new Date().toISOString(),
      })
    );

    router.push("/assistant");
  };

  return (
    <main className="min-h-screen bg-slate-100 px-6 py-12">
      <div className="mx-auto max-w-xl rounded-3xl bg-white p-10 shadow-xl">
        <h1 className="text-3xl font-bold text-slate-900">
          Create User Account
        </h1>

        <p className="mt-2 text-slate-500">
          Register as a normal user. Admin accounts are controlled manually.
        </p>

        <div className="mt-8 space-y-5">
          <Input label="Full Name *" value={name} onChange={setName} type="text" />

          <Input label="Email *" value={email} onChange={setEmail} type="email" />

          <Input
            label="Password *"
            value={password}
            onChange={setPassword}
            type="password"
          />

          <Input
            label="Confirm Password *"
            value={confirmPassword}
            onChange={setConfirmPassword}
            type="password"
          />

          {error && (
            <p className="rounded-2xl bg-red-50 p-4 text-sm font-semibold text-red-700">
              {error}
            </p>
          )}

          <button
            onClick={handleRegister}
            className="w-full rounded-2xl bg-blue-700 py-4 font-bold text-white"
          >
            Create Account
          </button>
        </div>

        <p className="mt-6 text-center text-sm text-slate-500">
          Already have an account?{" "}
          <Link href="/login" className="font-bold text-blue-700">
            Login
          </Link>
        </p>
      </div>
    </main>
  );
}

function Input({
  label,
  value,
  onChange,
  type,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type: string;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-slate-700">
        {label}
      </label>

      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-2xl border border-slate-200 bg-slate-50 p-4 outline-none focus:border-blue-500"
      />
    </div>
  );
}
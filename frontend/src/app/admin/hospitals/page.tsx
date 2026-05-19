"use client";

import { useEffect, useState } from "react";
import AdminGuard from "@/components/AdminGuard";
type Hospital = {
  id: number;
  name: string;
  english_name?: string;
  address: string;
  phone: string;
  county: string;
  emergency_level: string;
  logo_url?: string;
  official_website?: string;
  opening_hours?: string;
  short_description?: string;
  place?: string;
  language_support?: string;
  map_url?: string;
};

type FormErrors = {
  name?: string;
  english_name?: string;
  phone?: string;
  county?: string;
  opening_hours?: string;
  emergency_level?: string;
  map_url?: string;
  address?: string;
};

const emptyHospital: Hospital = {
  id: 0,
  name: "",
  english_name: "",
  address: "",
  phone: "",
  county: "",
  emergency_level: "General Hospital",
  logo_url: "",
  official_website: "",
  opening_hours: "",
  short_description: "",
  place: "",
  language_support: "",
  map_url: "",
};

export default function AdminHospitalsPage() {
  const [hospitals, setHospitals] = useState<Hospital[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingHospital, setEditingHospital] = useState<Hospital>(emptyHospital);
  const [errors, setErrors] = useState<FormErrors>({});

  useEffect(() => {
    loadHospitals();
  }, []);

  const loadHospitals = async () => {
    try {
      const saved = localStorage.getItem("admin_hospitals");

      if (saved) {
        setHospitals(JSON.parse(saved));
        setLoading(false);
        return;
      }

      const response = await fetch("http://localhost:8000/hospitals");
      const data = await response.json();

      if (Array.isArray(data)) {
        const formatted = data.map((hospital, index) => ({
          ...hospital,
          id: index + 1,
        }));

        setHospitals(formatted);
        localStorage.setItem("admin_hospitals", JSON.stringify(formatted));
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const validateForm = () => {
    const newErrors: FormErrors = {};

    if (!editingHospital.name.trim()) {
      newErrors.name = "Hospital Name is required";
    }

    if (!editingHospital.english_name?.trim()) {
      newErrors.english_name = "English Name is required";
    }

    if (!editingHospital.phone.trim()) {
      newErrors.phone = "Phone is required";
    }

    if (!editingHospital.county.trim()) {
      newErrors.county = "County is required";
    }

    if (!editingHospital.opening_hours?.trim()) {
      newErrors.opening_hours = "Opening Hours is required";
    }

    if (!editingHospital.emergency_level.trim()) {
      newErrors.emergency_level = "Emergency Level is required";
    }

    if (!editingHospital.map_url?.trim()) {
      newErrors.map_url = "Map URL is required";
    }

    if (!editingHospital.address.trim()) {
      newErrors.address = "Address is required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const saveHospital = () => {
    const isValid = validateForm();

    if (!isValid) {
      return;
    }

    let updated: Hospital[] = [];

    const exists = hospitals.find((h) => h.id === editingHospital.id);

    if (exists) {
      updated = hospitals.map((hospital) =>
        hospital.id === editingHospital.id ? editingHospital : hospital
      );
    } else {
      updated = [
        {
          ...editingHospital,
          id: Date.now(),
        },
        ...hospitals,
      ];
    }

    setHospitals(updated);
    localStorage.setItem("admin_hospitals", JSON.stringify(updated));

    setShowModal(false);
    setEditingHospital(emptyHospital);
    setErrors({});
  };

  const deleteHospital = (id: number) => {
    const confirmed = confirm("Delete this hospital?");
    if (!confirmed) return;

    const updated = hospitals.filter((hospital) => hospital.id !== id);
    setHospitals(updated);
    localStorage.setItem("admin_hospitals", JSON.stringify(updated));
  };

  const openEdit = (hospital: Hospital) => {
    setEditingHospital(hospital);
    setErrors({});
    setShowModal(true);
  };

  const openAdd = () => {
    setEditingHospital(emptyHospital);
    setErrors({});
    setShowModal(true);
  };

  const updateField = (field: keyof Hospital, value: string) => {
    setEditingHospital({
      ...editingHospital,
      [field]: value,
    });

    if (errors[field as keyof FormErrors]) {
      setErrors({
        ...errors,
        [field]: "",
      });
    }
  };

  const filteredHospitals = hospitals.filter((hospital) => {
    const keyword = search.toLowerCase();

    return (
      hospital.name?.toLowerCase().includes(keyword) ||
      hospital.english_name?.toLowerCase().includes(keyword) ||
      hospital.county?.toLowerCase().includes(keyword)
    );
  });

  return (
      <AdminGuard>
    <main className="min-h-screen bg-slate-100 p-6">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-4xl font-bold text-slate-900">
              Hospital Management
            </h1>

            <p className="mt-2 text-slate-600">
              Manage hospitals and healthcare records.
            </p>
          </div>

          <button
            onClick={openAdd}
            className="rounded-2xl bg-blue-700 px-6 py-4 font-semibold text-white shadow-lg shadow-blue-200"
          >
            + Add Hospital
          </button>
        </div>

        <div className="mb-6 rounded-3xl bg-white p-5 shadow-sm">
          <input
            type="text"
            placeholder="Search hospitals..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 p-4 outline-none"
          />
        </div>

        {loading ? (
          <div className="rounded-3xl bg-white p-10 text-center">
            Loading...
          </div>
        ) : (
          <div className="grid gap-5">
            {filteredHospitals.map((hospital) => (
              <div key={hospital.id} className="rounded-3xl bg-white p-6 shadow-sm">
                <div className="flex flex-col gap-6 lg:flex-row">
                  <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-3xl border bg-slate-50">
                    {hospital.logo_url ? (
                      <img
                        src={hospital.logo_url}
                        alt={hospital.name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <span className="text-sm text-slate-400">No Logo</span>
                    )}
                  </div>

                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <h2 className="text-2xl font-bold">{hospital.name}</h2>
                        <p className="text-slate-500">{hospital.english_name}</p>
                      </div>

                      <span className="rounded-2xl bg-red-100 px-4 py-2 text-sm font-semibold text-red-700">
                        {hospital.emergency_level}
                      </span>
                    </div>

                    <div className="mt-5 grid gap-4 md:grid-cols-2">
                      <InfoBox title="County" value={hospital.county} />
                      <InfoBox title="Phone" value={hospital.phone} />
                      <InfoBox title="Opening Hours" value={hospital.opening_hours} />
                      <InfoBox title="Languages" value={hospital.language_support} />
                    </div>

                    <div className="mt-5 rounded-2xl bg-slate-50 p-4">
                      <p className="text-sm font-bold">Address</p>
                      <p className="mt-2 text-sm">{hospital.address}</p>
                    </div>

                    <div className="mt-5 rounded-2xl bg-blue-50 p-4">
                      <p className="text-sm font-bold text-blue-700">
                        Description
                      </p>
                      <p className="mt-2 text-sm leading-7">
                        {hospital.short_description}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-3">
                      <button
                        onClick={() => openEdit(hospital)}
                        className="rounded-2xl bg-blue-700 px-5 py-3 font-semibold text-white"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => deleteHospital(hospital.id)}
                        className="rounded-2xl border border-red-200 px-5 py-3 font-semibold text-red-700"
                      >
                        Delete
                      </button>

                      {hospital.official_website && (
                        <a
                          href={hospital.official_website}
                          target="_blank"
                          className="rounded-2xl border border-slate-200 px-5 py-3 font-semibold text-slate-700"
                        >
                          Official Website
                        </a>
                      )}

                      {hospital.map_url && (
                        <a
                          href={hospital.map_url}
                          target="_blank"
                          className="rounded-2xl border border-emerald-200 px-5 py-3 font-semibold text-emerald-700"
                        >
                          Open Map
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-6">
            <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-white p-8">
              <div className="flex items-center justify-between">
                <h2 className="text-3xl font-bold">
                  {editingHospital.id ? "Edit Hospital" : "Add Hospital"}
                </h2>

                <button onClick={() => setShowModal(false)} className="text-2xl">
                  ✕
                </button>
              </div>

              <p className="mt-3 text-sm text-slate-500">
                Fields marked with <span className="font-bold text-red-600">*</span> are required.
              </p>

              <div className="mt-8 grid gap-5 md:grid-cols-2">
                <Input
                  label="Hospital Name"
                  required
                  value={editingHospital.name}
                  error={errors.name}
                  onChange={(v) => updateField("name", v)}
                />

                <Input
                  label="English Name"
                  required
                  value={editingHospital.english_name || ""}
                  error={errors.english_name}
                  onChange={(v) => updateField("english_name", v)}
                />

                <Input
                  label="Phone"
                  required
                  value={editingHospital.phone}
                  error={errors.phone}
                  onChange={(v) => updateField("phone", v)}
                />

                <Input
                  label="County"
                  required
                  value={editingHospital.county}
                  error={errors.county}
                  onChange={(v) => updateField("county", v)}
                />

                <Input
                  label="Opening Hours"
                  required
                  value={editingHospital.opening_hours || ""}
                  error={errors.opening_hours}
                  onChange={(v) => updateField("opening_hours", v)}
                />

                <Input
                  label="Emergency Level"
                  required
                  value={editingHospital.emergency_level}
                  error={errors.emergency_level}
                  onChange={(v) => updateField("emergency_level", v)}
                />

                <Input
                  label="Logo URL"
                  value={editingHospital.logo_url || ""}
                  onChange={(v) => updateField("logo_url", v)}
                />

                <Input
                  label="Website"
                  value={editingHospital.official_website || ""}
                  onChange={(v) => updateField("official_website", v)}
                />

                <Input
                  label="Map URL"
                  required
                  value={editingHospital.map_url || ""}
                  error={errors.map_url}
                  onChange={(v) => updateField("map_url", v)}
                />

                <Input
                  label="Languages"
                  value={editingHospital.language_support || ""}
                  onChange={(v) => updateField("language_support", v)}
                />
              </div>

              <div className="mt-5">
                <RequiredLabel label="Address" />
                <textarea
                  value={editingHospital.address}
                  onChange={(e) => updateField("address", e.target.value)}
                  className={`h-24 w-full rounded-2xl border bg-slate-50 p-4 outline-none ${
                    errors.address ? "border-red-500" : "border-slate-200"
                  }`}
                />
                {errors.address && (
                  <p className="mt-2 text-sm font-semibold text-red-600">
                    {errors.address}
                  </p>
                )}
              </div>

              <div className="mt-5">
                <label className="mb-2 block text-sm font-semibold">
                  Description
                </label>

                <textarea
                  value={editingHospital.short_description || ""}
                  onChange={(e) =>
                    updateField("short_description", e.target.value)
                  }
                  className="h-32 w-full rounded-2xl border border-slate-200 bg-slate-50 p-4 outline-none"
                />
              </div>

              <div className="mt-8 flex gap-4">
                <button
                  onClick={saveHospital}
                  className="rounded-2xl bg-blue-700 px-6 py-4 font-semibold text-white"
                >
                  Save Hospital
                </button>

                <button
                  onClick={() => setShowModal(false)}
                  className="rounded-2xl border border-slate-300 px-6 py-4 font-semibold text-slate-700"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
    </AdminGuard>
  );
}

function InfoBox({ title, value }: { title: string; value?: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
      <p className="text-xs font-bold uppercase text-slate-500">{title}</p>
      <p className="mt-2 text-sm font-semibold text-slate-900">
        {value || "N/A"}
      </p>
    </div>
  );
}

function RequiredLabel({ label }: { label: string }) {
  return (
    <label className="mb-2 block text-sm font-semibold">
      {label} <span className="text-red-600">*</span>
    </label>
  );
}

function Input({
  label,
  value,
  onChange,
  required = false,
  error,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  error?: string;
}) {
  return (
    <div>
      {required ? (
        <RequiredLabel label={label} />
      ) : (
        <label className="mb-2 block text-sm font-semibold">{label}</label>
      )}

      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full rounded-2xl border bg-slate-50 p-4 outline-none ${
          error ? "border-red-500" : "border-slate-200"
        }`}
      />

      {error && (
        <p className="mt-2 text-sm font-semibold text-red-600">{error}</p>
      )}
    </div>
  );
}
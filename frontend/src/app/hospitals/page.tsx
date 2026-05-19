"use client";

import { useEffect, useState } from "react";

type Hospital = {
  name: string;
  english_name: string;
  address: string;
  phone: string;
  county: string;
  emergency_level: string;
  logo_url: string;
  official_website: string;
  opening_hours: string;
  short_description: string;
  place: string;
  language_support: string;
  map_url: string;
};

const hospitalAliases: Record<string, string[]> = {
  "雙和醫院": ["shuang ho hospital", "shuanghe hospital", "shuang ho", "shuanghe"],
  "亞東紀念醫院": ["far eastern memorial hospital", "far eastern", "femh"],
  "台北慈濟醫院": ["taipei tzu chi hospital", "tzu chi", "taipei tzu chi"],
  "淡水馬偕紀念醫院": ["tamsui mackay memorial hospital", "mackay", "tamsui mackay"],
  "天主教耕莘醫院": ["cardinal tien hospital", "cardinal tien"],
  "天主教輔仁大學附設醫院": ["fu jen catholic university hospital", "fu jen hospital", "fju hospital"],
  "新北市立土城醫院": ["new taipei municipal tucheng hospital", "tucheng hospital"],
  "三軍總醫院": ["tri-service general hospital", "tsgh", "san jun"],
  "三軍總醫院松山分院": ["tri-service general hospital songshan branch", "songshan branch"],
  "三軍總醫院北投分院": ["tri-service general hospital beitou branch", "beitou branch"],
  "國軍桃園總醫院": ["taoyuan armed forces general hospital", "taoyuan general hospital"],
  "國軍高雄總醫院": ["kaohsiung armed forces general hospital", "kaohsiung general hospital"],
};

const normalizeText = (text: string) =>
  text
    .toString()
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "")
    .replace(/[()（）.-]/g, "");

const hasLogo = (url?: string) => {
  if (!url) return false;
  const cleaned = url.toString().trim().toLowerCase();
  return cleaned !== "" && cleaned !== "nan" && cleaned !== "none";
};

export default function HospitalsPage() {
  const [searchInput, setSearchInput] = useState("");
  const [activeSearch, setActiveSearch] = useState("");
  const [hospitals, setHospitals] = useState<Hospital[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedHospital, setSelectedHospital] = useState<Hospital | null>(null);

  useEffect(() => {
    fetch("http://localhost:8000/hospitals")
      .then((res) => res.json())
      .then((data) => {
  if (Array.isArray(data)) {
    setHospitals(data);
  } else {
    setHospitals([]);
  }
  setLoading(false);
})
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const handleSearch = () => {
    setActiveSearch(searchInput);
  };

const filteredHospitals = (hospitals || []).filter((hospital) => {
        const keyword = normalizeText(activeSearch);
    if (!keyword) return true;

    const aliases = hospitalAliases[hospital.name] || [];

    const searchableText = normalizeText(
      `${hospital.name} ${hospital.english_name} ${hospital.address} ${hospital.county} ${hospital.emergency_level} ${aliases.join(" ")}`
    );

    return searchableText.includes(keyword);
  });

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <section className="mx-auto max-w-7xl px-6 py-10">
        <div className="rounded-3xl bg-blue-700 p-8 text-white shadow-2xl shadow-blue-200">
          <p className="text-sm font-bold uppercase tracking-widest text-blue-100">
            Taiwan Hospital Finder
          </p>

          <h1 className="mt-4 text-4xl font-bold md:text-6xl">
            Find real hospitals in Taiwan.
          </h1>

          <p className="mt-5 max-w-3xl text-lg leading-8 text-blue-100">
            Search verified hospital records by Chinese name, English name, city,
            address, or emergency level.
          </p>
        </div>

        <div className="mt-8 rounded-3xl bg-white p-6 shadow-lg shadow-slate-200">
          <label className="text-sm font-bold text-slate-600">
            Search hospital
          </label>

          <div className="mt-3 flex gap-3">
            <input
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSearch();
              }}
              placeholder="Example: Shuang Ho Hospital, Far Eastern, 三軍總醫院..."
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 outline-none focus:border-blue-500"
            />

            <button
              onClick={handleSearch}
              className="flex items-center gap-2 rounded-2xl bg-blue-700 px-6 py-4 font-semibold text-white shadow-lg shadow-blue-200"
            >
              <span>🔍</span>
              <span className="hidden sm:inline">Search</span>
            </button>
          </div>

          {activeSearch && (
            <p className="mt-4 text-sm text-slate-500">
              Showing results for:{" "}
              <span className="font-semibold text-slate-800">{activeSearch}</span>
            </p>
          )}
        </div>

        {loading ? (
          <p className="mt-8 text-slate-500">Loading hospitals...</p>
        ) : filteredHospitals.length === 0 ? (
          <div className="mt-8 rounded-3xl bg-white p-8 text-center shadow-lg shadow-slate-200">
            <h2 className="text-2xl font-bold">No hospital found</h2>
            <p className="mt-3 text-slate-500">
              Try searching with another name, city, or Chinese hospital name.
            </p>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {filteredHospitals.map((hospital, index) => (
              <div
                key={`${hospital.name}-${index}`}
                className="rounded-3xl bg-white p-6 shadow-lg shadow-slate-200"
              >
                <div className="flex gap-5">
                  <HospitalLogo hospital={hospital} size="small" />

                  <div className="flex-1">
                    <h2 className="text-2xl font-bold">{hospital.name}</h2>
                    {hospital.english_name && (
                      <p className="mt-1 text-slate-500">
                        {hospital.english_name}
                      </p>
                    )}
                    <p className="mt-1 text-sm text-slate-400">{hospital.county}</p>
                  </div>
                </div>

                <div className="mt-5">
                  <span className="rounded-full bg-red-100 px-4 py-2 text-sm font-bold text-red-700">
                    {hospital.emergency_level}
                  </span>
                </div>

                <div className="mt-6 space-y-3 text-sm leading-7 text-slate-600">
                  <p>
                    <span className="font-bold text-slate-900">Address:</span>{" "}
                    {hospital.address}
                  </p>

                  <p>
                    <span className="font-bold text-slate-900">Phone:</span>{" "}
                    {hospital.phone}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={hospital.map_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-2xl bg-blue-700 px-5 py-3 font-semibold text-white"
                  >
                    Show on Map
                  </a>

                  <button
                    onClick={() => setSelectedHospital(hospital)}
                    className="rounded-2xl border border-slate-200 px-5 py-3 font-semibold text-slate-700"
                  >
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {selectedHospital && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-6">
          <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-white p-8 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div className="flex gap-5">
                <HospitalLogo hospital={selectedHospital} size="large" />

                <div>
                  <h2 className="text-3xl font-bold text-slate-900">
                    {selectedHospital.name}
                  </h2>

                  {selectedHospital.english_name && (
                    <p className="mt-2 text-lg text-slate-500">
                      {selectedHospital.english_name}
                    </p>
                  )}
                </div>
              </div>

              <button
                onClick={() => setSelectedHospital(null)}
                className="rounded-full bg-slate-100 px-4 py-2 font-bold text-slate-600"
              >
                ✕
              </button>
            </div>

            <div className="mt-6 rounded-3xl bg-blue-50 p-5">
              <p className="text-sm font-bold text-blue-700">Description</p>
              <p className="mt-2 leading-7 text-slate-700">
                {selectedHospital.short_description || "No description available."}
              </p>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <DetailItem title="Address" value={selectedHospital.address} />
              <DetailItem title="Phone" value={selectedHospital.phone} />
              <DetailItem title="Place" value={selectedHospital.place} />
              <DetailItem title="County" value={selectedHospital.county} />
              <DetailItem title="Opening Hours" value={selectedHospital.opening_hours} />
              <DetailItem title="Language Support" value={selectedHospital.language_support} />
              <DetailItem title="Emergency Level" value={selectedHospital.emergency_level} />
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={selectedHospital.map_url}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl bg-blue-700 px-6 py-3 font-semibold text-white"
              >
                Show on Map
              </a>

              {selectedHospital.official_website && (
                <a
                  href={selectedHospital.official_website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-2xl border border-slate-200 px-6 py-3 font-semibold text-slate-700"
                >
                  Official Website
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

function HospitalLogo({
  hospital,
  size,
}: {
  hospital: Hospital;
  size: "small" | "large";
}) {
  const boxSize = size === "large" ? "h-24 w-24 rounded-3xl" : "h-20 w-20 rounded-2xl";
  const textSize = size === "large" ? "text-2xl" : "text-xl";

  return (
    <div
      className={`flex ${boxSize} shrink-0 items-center justify-center overflow-hidden border border-slate-200 bg-white shadow-sm`}
    >
      {hasLogo(hospital.logo_url) ? (
        <img
          src={hospital.logo_url.trim()}
          alt={hospital.name}
          className="h-full w-full object-contain p-1"
        />
      ) : (
        <span className={`${textSize} font-bold text-blue-700`}>醫</span>
      )}
    </div>
  );
}

function DetailItem({ title, value }: { title: string; value: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
      <p className="text-sm font-bold text-slate-500">{title}</p>
      <p className="mt-2 leading-7 text-slate-800">
        {value || "Not available"}
      </p>
    </div>
  );
}
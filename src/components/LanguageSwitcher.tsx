"use client";

import { useLocale } from "./LocaleProvider";
import type { Locale } from "@/lib/translations";

const LOCALES: { code: Locale; label: string; flag: string }[] = [
  { code: "en", label: "EN", flag: "🇬🇧" },
  { code: "si", label: "සිං", flag: "🇱🇰" },
  { code: "ta", label: "தமி", flag: "🇱🇰" },
];

export default function LanguageSwitcher() {
  const { locale, setLocale } = useLocale();

  return (
    <div className="flex items-center gap-1 bg-gray-100 dark:bg-gray-800 rounded-xl p-1">
      {LOCALES.map((l) => (
        <button
          key={l.code}
          onClick={() => setLocale(l.code)}
          className={`px-2 py-1 rounded-lg text-xs font-bold transition ${
            locale === l.code
              ? "bg-white dark:bg-gray-700 shadow-sm text-blue-600 dark:text-blue-400"
              : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
          }`}
          title={l.code === "en" ? "English" : l.code === "si" ? "Sinhala" : "Tamil"}
        >
          {l.flag} {l.label}
        </button>
      ))}
    </div>
  );
}

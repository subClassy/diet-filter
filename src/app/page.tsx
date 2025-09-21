"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

export default function Home() {
  const [restrictions, setRestrictions] = useState<string[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("restrictions");
    if (saved) {
      setRestrictions(JSON.parse(saved));
    } else {
      setRestrictions([]);
    }
  }, []);

  return (
    <main className="min-h-screen flex justify-center">
      <div className="w-full max-w-md min-h-screen flex flex-col items-center p-6">
        <p className="text-xl font-bold text-black mb-6">Your current restrictions:</p>
        <div className="flex flex-wrap gap-2 mb-6">
          {restrictions.map((item, idx) => (
            <span
              key={idx}
              className="px-3 py-1 rounded-full bg-warm-200 text-black text-sm"
            >
              ❌ {item}
            </span>
          ))}
        </div>

        <div className="flex flex-col gap-4 w-full">
          {restrictions.length === 0 ? (
            <Link href="/profile">
              <button className="w-full bg-warm-500 text-warm-50 py-2 rounded-lg shadow hover:bg-warm-600 transition">
                ➕ Add Dietary Restrictions
              </button>
            </Link>
          ) : (
            <button className="w-full bg-warm-500 text-warm-50 py-2 rounded-lg shadow hover:bg-warm-600 transition">
              📷 Analyze Menu
            </button>
          )}
        </div>
      </div>
    </main>
  );
}

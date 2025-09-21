"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const COMMON_RESTRICTIONS = [
  "Beef", "Pork", "Chicken", "Fish", "Seafood", "Dairy", "Eggs", "Gluten", "Nuts"
];

export default function Profile() {
  const [selected, setSelected] = useState<string[]>([]);
  const router = useRouter();

  useEffect(() => {
    const saved = localStorage.getItem("restrictions");
    if (saved) {
      setSelected(JSON.parse(saved));
    } else {
      setSelected([]);
    }
  }, []);

  const toggleItem = (item: string) => {
    setSelected(prev =>
      prev.includes(item) ? prev.filter(i => i !== item) : [...prev, item]
    );
  };

  const saveProfile = () => {
    localStorage.setItem("restrictions", JSON.stringify(selected));
    router.push("/");
  };

  return (
    <main className="min-h-screen flex justify-center">
      <div className="w-full max-w-md min-h-screen flex flex-col items-center p-6">
        <p className="text-xl font-bold text-black mb-4">Build Your No-Go List</p>
        <p className="text-base text-black mb-2">Tap foods you avoid:</p>

        <div className="flex flex-wrap justify-center gap-2 mb-6">
          {COMMON_RESTRICTIONS.map((item, idx) => (
            <button
              key={idx}
              onClick={() => toggleItem(item)}
              className={`px-3 py-1 rounded-full border text-sm ${selected.includes(item)
                  ? "bg-warm-500 text-black border-warm-500"
                  : "bg-warm-100 text-black border-warm-200"
                }`}
            >
              {item}
            </button>
          ))}
        </div>

        <button
          onClick={saveProfile}
          className="w-full bg-warm-500 text-warm-50 py-2 rounded-lg shadow hover:bg-warm-600 transition"
        >
          Save Profile
        </button>
      </div>
    </main>
  );
}

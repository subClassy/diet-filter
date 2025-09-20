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
    <main className="min-h-screen bg-white p-6">
      <h1 className="text-xl font-bold mb-4">Build Your No-Go List</h1>
      <p className="mb-4">Tap foods you avoid:</p>
      
      <div className="flex flex-wrap gap-2 mb-6">
        {COMMON_RESTRICTIONS.map((item, idx) => (
          <button
            key={idx}
            onClick={() => toggleItem(item)}
            className={`px-3 py-1 rounded-full border text-sm ${
              selected.includes(item)
                ? "bg-red-500 text-white border-red-600"
                : "bg-gray-100 text-gray-700 border-gray-300"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      <button
        onClick={saveProfile}
        className="w-full bg-blue-600 text-white py-2 rounded-lg shadow hover:bg-blue-700"
      >
        Save Profile
      </button>
    </main>
  );
}

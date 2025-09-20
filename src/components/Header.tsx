"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="w-full text-black p-4 text-lg font-semibold flex justify-between items-center">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-warm-600"></div>
              <div className="text-2xl">
                FoodBuddy
              </div>
            </div>
            {pathname === "/" && (
              <div
                className="text-base cursor-pointer"
                style={{ fontFamily: 'Segoe UI, sans-serif' }}
              >
                <Link href="/profile">
                  ✏️ Edit Profile
                </Link>
              </div>
            )}
        </header>
    );
}
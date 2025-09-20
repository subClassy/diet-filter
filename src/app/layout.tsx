import type { Metadata } from "next";
import Header from "@/components/Header";
import "./globals.css";

export const metadata: Metadata = {
  title: "FoodBuddy",
  description: "Your personal assistant for filtering food items based on dietary preferences.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const pathname = typeof window !== "undefined" ? window.location.pathname : "/";

  return (
    <html lang="en">
      <body className="bg-warm-50 flex flex-col items-center">
        <Header />
        <main className="w-full max-w-md min-h-screen flex flex-col">
          <div className="flex-1 p-4">
            {children}
          </div>
        </main>
      </body>
    </html>
  );
}


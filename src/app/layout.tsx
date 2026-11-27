import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "City General Hospital | Department Navigator",
  description:
    "AI-powered hospital department locator and navigation assistant",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-slate-50 text-slate-900 antialiased">
        {/* Header */}
        <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
          <div className="max-w-5xl mx-auto px-4 h-16 flex items-center gap-3">
            <div className="w-9 h-9 bg-sky-600 rounded-xl flex items-center justify-center">
              <svg
                className="w-5 h-5 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                />
              </svg>
            </div>
            <div>
              <h1 className="font-semibold text-slate-800 leading-tight">
                City General Hospital
              </h1>
              <p className="text-xs text-slate-500">Department Navigator</p>
            </div>
          </div>
        </header>

        <main>{children}</main>
      </body>
    </html>
  );
}

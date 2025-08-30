// src/app/layout.tsx
import "./globals.css";
import { ReactNode } from "react";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <header className="w-full bg-gray-800 text-white p-4">
          <h1 className="text-lg font-semibold">My App</h1>
        </header>
        <main className="flex-1 p-6 bg-gray-50">{children}</main>
        <footer className="w-full bg-gray-800 text-white p-4 text-center">
          <p>© {new Date().getFullYear()} My App</p>
        </footer>
      </body>
    </html>
  );
}
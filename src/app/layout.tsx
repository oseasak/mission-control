import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { GlobalProvider } from "../context/GlobalContext";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "My App",
  description: "Phase 1 with Context + Reducer",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-gray-100 text-gray-900`}>
        <GlobalProvider>{children}</GlobalProvider>
      </body>
    </html>
  );
}
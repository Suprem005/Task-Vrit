import type { Metadata } from "next";
import "./globals.css";
import { nohemi } from "./font";

export const metadata: Metadata = {
  title: "SkillShikshya UI Task",
  description: "Frontend trainee assignment",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className={`${nohemi.className} min-h-full flex flex-col`}>
        {children}
      </body>
    </html>
  );
}

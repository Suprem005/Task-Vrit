import type { Metadata } from "next";
import "./globals.css";
import { nohemi } from "./font";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Provider } from "react-redux";
import { store } from "@/redux/store";
import ReduxStoreProvider from "@/providers/ReduxStoreProvider";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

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
    <html
      lang="en"
      className={cn("h-full antialiased", "font-sans", geist.variable)}
    >
      <body className={`${nohemi.className} min-h-full flex flex-col`}>
        <ReduxStoreProvider>{children}</ReduxStoreProvider>
      </body>
    </html>
  );
}

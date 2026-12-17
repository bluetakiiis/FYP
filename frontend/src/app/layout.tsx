import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { UserProfileProvider } from "@/context/UserProfileContext";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

export const metadata: Metadata = {
  title: "LeafLine",
  description:
    "An initial, privacy-conscious indication of possible plant disease from a leaf image.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={geist.variable}>
      <body className="min-h-screen antialiased">
        <UserProfileProvider>{children}</UserProfileProvider>
      </body>
    </html>
  );
}

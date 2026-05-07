import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata = {
  title: "To-Do List App",
  description: "Aplikasi manajemen daftar tugas sederhana",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="light">
      <body className={`${geistSans.variable} font-sans min-h-screen bg-base-200`}>
        {children}
      </body>
    </html>
  );
}

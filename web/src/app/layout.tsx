import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import Link from "next/link";
import { MainNav } from "@/components/MainNav";
import { profile } from "@/data/profile";
import "./globals.css";

const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin"], axes: ["wdth"] });

const navLinks = [
  { label: "Journey", id: "journey" },
  { label: "Skills", id: "skills" },
  ...(profile.links.length > 0 ? [{ label: "Contact", id: "contact" }] : []),
];

export const metadata: Metadata = {
  title: { default: `${profile.name} | Full stack developer`, template: `%s | ${profile.name}` },
  description: profile.intro,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${archivo.variable} antialiased`}>
      <body>
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-20 focus:bg-surface focus:p-3"
        >
          Skip to content
        </a>
        <header className="site-header sticky top-0 z-10 border-b border-line">
          <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-x-4 px-5 py-1 text-sm sm:px-8">
            <Link href="/" className="py-2.5 font-semibold">
              {profile.name}
            </Link>
            <MainNav links={navLinks} />
          </div>
        </header>
        <main id="content" tabIndex={-1} className="mx-auto max-w-6xl px-5 pb-16 pt-10 sm:pt-12 outline-none sm:px-8">
          {children}
        </main>
      </body>
    </html>
  );
}

import type { Metadata, Viewport } from "next";
import { Figtree, Gabarito } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { profile } from "@/content/dados";
import "./globals.css";

const gabarito = Gabarito({ variable: "--font-gabarito", subsets: ["latin"] });
const figtree = Figtree({ variable: "--font-figtree", subsets: ["latin"] });

// Na Vercel a URL de produção vem automaticamente; localmente usa localhost.
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

const description =
  "Portfólio de João Ryan da Silva Santos, desenvolvedor web formado em Sistemas de Informação. Sites, ferramentas e jogos que rodam no navegador.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: profile.shortName,
    template: "%s",
  },
  description,
  keywords: [
    "João Ryan",
    "portfólio",
    "desenvolvedor web",
    "Sistemas de Informação",
    "UNIFACOL",
    "Next.js",
    "React",
    "cibersegurança",
    "jogos",
  ],
  authors: [{ name: profile.name, url: siteUrl }],
  creator: profile.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: siteUrl,
    siteName: profile.shortName,
    title: profile.shortName,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: profile.shortName,
    description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#120d1c" },
    { media: "(prefers-color-scheme: light)", color: "#f8f6ff" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${gabarito.variable} ${figtree.variable}`}
    >
      <body className="min-h-dvh">
        <a
          href="#conteudo"
          className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-full bg-fg px-5 py-3 font-semibold text-bg focus-visible:translate-y-0"
        >
          Pular para o conteúdo
        </a>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <Navbar />
          <main id="conteudo" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}

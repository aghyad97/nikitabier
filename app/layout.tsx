import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { Toaster } from "@/components/ui/sonner";
import { ThemeProvider } from "@/components/theme-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nikita Bier's X Success Guide | Best Tips for Twitter Growth",
  description:
    "Discover the best tips and strategies from Nikita Bier (@nikitabier) for growing on X (Twitter), appearing more in feeds, and building a successful presence. Learn what to do and what to avoid.",
  keywords:
    "Twitter, X, social media, growth, tips, Nikita Bier, algorithm, engagement, content creation",
  authors: [{ name: "Nikita Bier" }],
  openGraph: {
    title: "Nikita Bier's X Success Guide",
    description:
      "Best tips and strategies for growing on X (Twitter) and appearing more in feeds",
    type: "website",
    url: "https://nikitabier.com",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nikita Bier's X Success Guide",
    description:
      "Best tips and strategies for growing on X (Twitter) and appearing more in feeds",
    creator: "@nikitabier",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Analytics />
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}

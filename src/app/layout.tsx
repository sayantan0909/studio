import type { Metadata } from "next";
import { PT_Sans } from 'next/font/google';
import "./globals.css";
import { MainProviders } from "@/components/providers/main-providers";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Toaster } from "@/components/ui/toaster";
import { cn } from "@/lib/utils";
import { AppProviders } from "@/components/providers/app-providers";

const ptSans = PT_Sans({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-sans',
});

export const metadata: Metadata = {
  title: "OpenMindHub",
  description: "AI-powered mental wellness companion.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head />
      <body
        className={cn(
          "min-h-screen bg-background font-sans antialiased",
          ptSans.variable
        )}
      >
        <MainProviders>
          <div className="relative flex min-h-dvh flex-col bg-main-gradient">
            <Header />
            <AppProviders>
              <main className="flex-1 pb-24">{children}</main>
            </AppProviders>
            <Footer />
          </div>
          <Toaster />
        </MainProviders>
      </body>
    </html>
  );
}

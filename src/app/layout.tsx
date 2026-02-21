import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import Providers from "@/components/Providers";
import { LocaleProvider } from "@/components/LocaleProvider";
import SiteLayout from "@/components/SiteLayout";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "CarRent SL | Best Car Rental Service",
    template: "%s | CarRent SL",
  },
  description:
    "Rent your dream car in Sri Lanka. Affordable rates, easy online booking, wide fleet of vehicles.",
  keywords: ["car rental", "Sri Lanka", "vehicle hire", "CarRent SL", "rent a car"],
  openGraph: {
    title: "CarRent SL | Best Car Rental Service",
    description: "Rent your dream car in Sri Lanka today.",
    url: "https://carrentsl.lk",
    siteName: "CarRent SL",
    type: "website",
  },
  twitter: { card: "summary_large_image", site: "@CarRentSL" },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en" suppressHydrationWarning>
        <body className={`${inter.className} bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 overflow-x-hidden`}>
          <Providers>
            <LocaleProvider>
              <SiteLayout>
                {children}
              </SiteLayout>
            </LocaleProvider>
          </Providers>
        </body>
      </html>
    </ClerkProvider>
  );
}
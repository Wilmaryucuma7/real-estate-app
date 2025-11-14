import type { Metadata } from "next";
import "./globals.css";
import { Header, Footer } from "@/components/layout";
import { ErrorBoundary } from "@/components/ui";

export const metadata: Metadata = {
  title: "Real Estate App - Find Your Dream Property",
  description: "Browse and discover amazing properties with our modern real estate platform. Filter by location, price range, and more.",
  keywords: ["real estate", "properties", "houses", "apartments", "buy", "rent"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased flex flex-col min-h-screen">
        <Header />
        <ErrorBoundary>
          <main className="flex-1 py-8 md:py-12">
            {children}
          </main>
        </ErrorBoundary>
        <Footer />
      </body>
    </html>
  );
}

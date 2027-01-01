import type { Metadata, Viewport } from "next";
import { LanguageProvider } from "@/context/LanguageContext";
import { RacesProvider } from "@/context/RacesContext";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { ServiceWorkerRegister } from "@/components/layout/ServiceWorkerRegister";
import { PageLoader } from "@/components/layout/PageLoader";
import { TopProgressBar } from "@/components/layout/TopProgressBar";
import { ScrollToTopButton } from "@/components/layout/ScrollToTopButton";
import { InstallAppPrompt } from "@/components/layout/InstallAppPrompt";
import "./globals.css";

export const metadata: Metadata = {
  title: "சவாரி (Savari) — வடக்கு மாகாணம் & இலங்கை மாட்டு வண்டி சவாரி",
  description:
    "யாழ்ப்பாணம், மன்னார், கிளிநொச்சி, வவுனியா மற்றும் இலங்கை முழுவதும் நடைபெறும் பாரம்பரிய மாட்டு வண்டி சவாரி (Savari) போட்டிகள். காளை மாடு வாங்கல்-விற்றல் விரைவில்.",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "சவாரி",
  },
  icons: {
    icon: "/images/Favicon.png",
    apple: "/images/Favicon.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0b4a1e",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ta" translate="no" className="notranslate">
      <head>
        <meta name="google" content="notranslate" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Noto+Sans+Sinhala:wght@400;500;600;700&family=Noto+Sans+Tamil:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        suppressHydrationWarning
        className="min-h-screen bg-parchment text-ink antialiased selection:bg-crimson/15 selection:text-crimson"
      >
        <LanguageProvider>
          <RacesProvider>
            <PageLoader />
            <TopProgressBar />
            <div className="min-h-screen flex flex-col bg-parchment text-ink pb-16 md:pb-0">
              <Navbar />
              <main className="flex-1">{children}</main>
              <Footer />
              <MobileBottomNav />
              <InstallAppPrompt />
              <ScrollToTopButton />
              <ServiceWorkerRegister />
            </div>
          </RacesProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}

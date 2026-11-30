import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Playfair_Display, Amiri } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800"],
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-editorial",
  display: "swap",
  weight: ["600", "700", "800", "900"],
});

const amiri = Amiri({
  subsets: ["arabic"],
  variable: "--font-arabic",
  display: "swap",
  weight: ["400", "700"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://maihyaassunnah.my.id"),
  title: "MA Ihya' As-Sunnah Singkut | Madrasah Aliyah Berbasis Pesantren",
  description:
    "Portal Resmi Madrasah Aliyah (MA) Ihya' As-Sunnah Singkut, Sarolangun, Jambi. Memadukan kurikulum Kemenag dengan kepesantrenan, tahfidz Al-Qur'an 30 juz, bahasa Arab aktif, dan sains modern.",
  keywords: [
    "MA Ihya As-Sunnah",
    "Singkut",
    "Sarolangun",
    "Madrasah Aliyah Jambi",
    "Pesantren Singkut",
    "PPDB MA Ihya As-Sunnah",
    "Tahfidz Quran Singkut",
  ],
  authors: [{ name: "MA Ihya' As-Sunnah Singkut" }],
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "MA Ihya' As-Sunnah Singkut",
    title: "MA Ihya' As-Sunnah Singkut | Madrasah Aliyah Berbasis Pesantren",
    description:
      "Portal Resmi Madrasah Aliyah (MA) Ihya' As-Sunnah Singkut, Sarolangun, Jambi.",
    images: [
      {
        url: "/images/hero-santri.jpg",
        width: 1200,
        height: 675,
        alt: "MA Ihya' As-Sunnah Singkut",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/images/hero-santri.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${playfair.variable} ${amiri.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var s=localStorage.getItem('theme_mode');var p=window.matchMedia('(prefers-color-scheme: dark)').matches;if(s==='dark'||(!s&&p)){document.documentElement.classList.add('dark');}else{document.documentElement.classList.remove('dark');}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#1E242B] antialiased selection:bg-[#C5A059] selection:text-white font-sans">
        {children}
      </body>
    </html>
  );
}

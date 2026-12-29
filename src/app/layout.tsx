import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/shared/WhatsAppButton";
import MobileBottomBar from "@/components/layout/MobileBottomBar";
import StructuredData from "@/components/seo/StructuredData";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default:
      "NandaN Rehab & Dr. Bala Dental Clinic | Pain Clinic, PMR, Artificial Limb & Dentist in Thanjavur",
    template:
      "%s | NandaN Robotic Rehabilitation Centre & Dr. Bala Dental Clinic",
  },
  description:
    "Looking for a pain clinic, PMR specialist, ortho & neuro rehabilitation, artificial limb centre (prosthesis & orthosis), or dentist & dental surgeon near you in Thanjavur? Visit NandaN Robotic Rehabilitation Centre & Dr. Bala Dental Clinic, Manojipatti Road, Thanjavur.",
  keywords: [
    "pain clinic near me",
    "pain clinic Thanjavur",
    "pain management clinic Thanjavur",
    "PMR specialist near me",
    "PMR specialist Thanjavur",
    "physiatrist Thanjavur",
    "physical medicine and rehabilitation Thanjavur",
    "ortho doctor near me",
    "ortho doctor Thanjavur",
    "orthopaedic rehabilitation Thanjavur",
    "neuro doctor near me",
    "neuro doctor Thanjavur",
    "neurological rehabilitation Thanjavur",
    "stroke rehabilitation Thanjavur",
    "artificial limb centre near me",
    "artificial limb centre Thanjavur",
    "prosthetic and orthotic centre Thanjavur",
    "prosthesis Thanjavur",
    "orthosis Thanjavur",
    "custom artificial leg Thanjavur",
    "calipers and braces Thanjavur",
    "dentist near me",
    "dentist Thanjavur",
    "dental surgeon near me",
    "dental surgeon Thanjavur",
    "Dr Bala Dental Clinic Thanjavur",
    "robotic gait training Thanjavur",
    "physiotherapy Thanjavur",
    "dental implants Thanjavur",
    "root canal treatment Thanjavur",
    "orthodontist braces Thanjavur",
    "Dr Balamurali Thanjavur",
    "Dr Yasothai Thanjavur",
    "diabetic foot care Thanjavur",
  ],
  authors: [
    { name: "NandaN Robotic Rehabilitation Centre" },
  ],
  openGraph: {
    title:
      "NandaN Robotic Rehabilitation Centre & Dr. Bala Dental Clinic | Thanjavur",
    description:
      "Pain clinic, PMR specialist, ortho & neuro rehabilitation, prosthetic and orthotic artificial limb centre, and dental surgeon in Thanjavur.",
    url: "https://www.nandanrehab.life",
    siteName:
      "NandaN Robotic Rehabilitation Centre & Dr. Bala Dental Clinic",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/logo.jpg",
        width: 1200,
        height: 630,
        alt: "NandaN Robotic Rehabilitation Centre & Dr. Bala Dental Clinic Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "NandaN Robotic Rehabilitation Centre & Dr. Bala Dental Clinic | Thanjavur",
    description:
      "Pain clinic, PMR specialist, ortho & neuro rehabilitation, artificial limb centre (prosthesis & orthosis), and dental surgeon in Thanjavur.",
    images: ["/images/logo.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  metadataBase: new URL("https://www.nandanrehab.life"),
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-offwhite text-text-primary">
        <StructuredData />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppButton />
        <MobileBottomBar />
      </body>
    </html>
  );
}

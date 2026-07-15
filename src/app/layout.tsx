import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "StepUp Rehabilitation | Clinical Psychologist in Rudrapur | Dr. Madhvi Awasthi",
  description: "Welcome to StepUp Rehabilitation Center, a trusted space for personalised psychological counselling and mental wellness led by RCI-registered Clinical & Rehabilitation Psychologist Dr. Madhvi Awasthi.",
  keywords: "psychologist in rudrapur, clinical psychologist, stepup rehabilitation, madhvi awasthi, mental health counseling, child therapy, autism treatment, ADHD therapy, rudrapur",
  openGraph: {
    title: "StepUp Rehabilitation | Clinical Psychologist in Rudrapur",
    description: "Personalised psychological counselling and mental wellness in a safe, confidential, and compassionate environment.",
    url: "https://stepuprehabilitation.com/",
    siteName: "StepUp Rehabilitation",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${playfairDisplay.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-[#F9F7F3] text-[#1B241C] selection:bg-[#D48B74]/20 selection:text-[#1B241C]">
        {children}
      </body>
    </html>
  );
}

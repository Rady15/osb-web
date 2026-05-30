import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "OSB | One Stop Business — كل ما يحتاجه بزنسك في تواصل واحد",
  description: "OSB وسيطك الموثوق لجميع خدمات الأعمال في السعودية. نشخّص فكرتك، نحدد الكيان الصح، ونوجّهك خطوة بخطوة — من التأسيس والقانون والمحاسبة والتسويق حتى تأجير المكتب وممارسة النشاط. ركّز على بزنسك — نحن نتكفل بالباقي.",
  keywords: "تأسيس شركة في السعودية, خدمات أعمال متكاملة, محاسب قانوني معتمد السعودية, محامي تجاري الرياض, تسويق رقمي السعودية, استشارات أعمال مجانية, دراسة جدوى اقتصادية, متابعة إجراءات حكومية, تأجير مكاتب مجهزة, اختيار الكيان القانوني المناسب, One Stop Business السعودية",
  authors: [{ name: "OSB — One Stop Business" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "OSB | One Stop Business — كل ما يحتاجه بزنسك في تواصل واحد",
    description: "OSB وسيطك الموثوق لجميع خدمات الأعمال في السعودية. نشخّص فكرتك، نحدد الكيان الصح، ونوجّهك خطوة بخطوة.",
    type: "website",
    locale: "ar_SA",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body
        className={`${cairo.variable} font-sans antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}

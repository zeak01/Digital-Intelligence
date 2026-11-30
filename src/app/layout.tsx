import type { Metadata } from "next";
import "./globals.css";
import { AppProviders } from "@/components/providers/app-providers";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { getCurrentUser } from "@/lib/security/rbac";

export const metadata: Metadata = {
  title: {
    default: "Digital Intelligence | Cybersecurity Education & Threat Awareness",
    template: "%s | Digital Intelligence",
  },
  description:
    "Stay Informed. Think Secure. Protect Your Digital World. Explore emerging cyber threats, interactive cybersecurity courses, flashcards, and knowledge assessments.",
  openGraph: {
    title: "Digital Intelligence",
    description:
      "Public cybersecurity education, threat intelligence centre, and interactive learning academy.",
    type: "website",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const user = await getCurrentUser();

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <AppProviders>
          <Navbar user={user} />
          <main className="flex-1">{children}</main>
          <Footer />
        </AppProviders>
      </body>
    </html>
  );
}

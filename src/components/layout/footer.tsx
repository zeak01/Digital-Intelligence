import Link from "next/link";
import { Shield, Globe, Mail, BookOpen } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border bg-[#071426] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4 md:col-span-2">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0B1F38] border border-[#168BFF]/40">
                <Shield className="h-5 w-5 text-[#19D3E5]" />
              </div>
              <div>
                <p className="text-sm font-bold tracking-wider uppercase text-white">
                  Digital Intelligence
                </p>
                <p className="text-xs text-[#19D3E5]">
                  Stay Informed. Think Secure. Protect Your Digital World.
                </p>
              </div>
            </div>
            <p className="max-w-md text-sm text-slate-400 leading-relaxed">
              A public cybersecurity education and threat awareness platform
              empowering citizens, students, professionals, and organizations
              with practical defensive skills and verified security intelligence.
            </p>
            <div className="flex items-center gap-4 pt-1 text-xs text-slate-400">
              <a
                href="https://www.cisa.gov"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#19D3E5] transition-colors"
              >
                <Globe className="h-3.5 w-3.5" />
                CISA Resources
              </a>
              <a
                href="https://owasp.org"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#19D3E5] transition-colors"
              >
                <BookOpen className="h-3.5 w-3.5" />
                OWASP Guidance
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 hover:text-[#19D3E5] transition-colors"
              >
                <Mail className="h-3.5 w-3.5" />
                Contact Team
              </Link>
            </div>
          </div>

          {/* Platform Links */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">
              Platform
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/academy" className="hover:text-[#19D3E5] transition-colors">
                  Learning Academy
                </Link>
              </li>
              <li>
                <Link href="/flashcards" className="hover:text-[#19D3E5] transition-colors">
                  Interactive Flashcards
                </Link>
              </li>
              <li>
                <Link href="/threats" className="hover:text-[#19D3E5] transition-colors">
                  Cyber Threat Centre
                </Link>
              </li>
              <li>
                <Link href="/news" className="hover:text-[#19D3E5] transition-colors">
                  Intelligence News
                </Link>
              </li>
              <li>
                <Link href="/glossary" className="hover:text-[#19D3E5] transition-colors">
                  Knowledge Library
                </Link>
              </li>
            </ul>
          </div>

          {/* Governance Links */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">
              Governance & Legal
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/about" className="hover:text-[#19D3E5] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#19D3E5] transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-[#19D3E5] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-[#19D3E5] transition-colors">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-800 pt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} Digital Intelligence. All educational
            materials are strictly defensive and informational.
          </p>
          <p className="text-slate-500">
            Educational Disclaimer: Demonstration threat & news items are
            provided for awareness and training, not as live emergency alerts.
          </p>
        </div>
      </div>
    </footer>
  );
}

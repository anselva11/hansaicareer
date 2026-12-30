import React from 'react';
import { Mail, MapPin } from 'lucide-react';
import logoUrl from '../../Assets/Logo.png';
import { COMPANY_EMAIL } from '../data/careerData';

function LinkedInIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-4 h-4 text-blue-300"
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-4 h-4 text-blue-300"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export default function Footer({ onNavigate }) {
  const handleLinkClick = (e, href) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      onNavigate(href);
    }
  };

  return (
    <footer className="bg-[#041229] text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <div className="inline-block bg-white px-4 py-2 rounded-xl shadow-sm mb-5">
              <img
                src={logoUrl}
                alt="Hansai Shipping Line"
                className="h-8 w-auto object-contain"
              />
            </div>
            <h3 className="font-display text-lg font-bold text-white">
              Hansai Shipping Line
            </h3>
            <p className="mt-1.5 text-sm font-medium text-blue-200">
              Moving Businesses Beyond Borders.
            </p>
            <p className="mt-4 text-sm text-slate-400 leading-relaxed max-w-sm">
              Connecting international markets through reliable maritime shipping,
              freight forwarding, export-import expertise, and dedicated logistics
              teams.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <h4 className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-white mb-4">
              Company &amp; Careers
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="#why-hansai"
                  onClick={(e) => handleLinkClick(e, '#why-hansai')}
                  className="hover:text-white transition-colors"
                >
                  About Hansai
                </a>
              </li>
              <li>
                <a
                  href="#open-positions"
                  onClick={(e) => handleLinkClick(e, '#open-positions')}
                  className="hover:text-white transition-colors"
                >
                  Careers
                </a>
              </li>
              <li>
                <a
                  href="#departments"
                  onClick={(e) => handleLinkClick(e, '#departments')}
                  className="hover:text-white transition-colors"
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${COMPANY_EMAIL}`}
                  className="hover:text-white transition-colors"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Connect & Office Column */}
          <div className="md:col-span-4">
            <h4 className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-white mb-4">
              Connect With Us
            </h4>
            <div className="space-y-3 text-sm text-slate-400 mb-5">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-blue-300 mt-0.5 shrink-0" aria-hidden="true" />
                <span>Jakarta Maritime Business District, Jakarta, Indonesia</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-blue-300 shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${COMPANY_EMAIL}`}
                  className="hover:text-white transition-colors"
                >
                  {COMPANY_EMAIL}
                </a>
              </p>
            </div>

            <div className="flex items-center gap-3">
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white/8 hover:bg-white/15 border border-white/10 text-xs font-medium text-white transition-colors"
              >
                <LinkedInIcon />
                LinkedIn
              </a>
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white/8 hover:bg-white/15 border border-white/10 text-xs font-medium text-white transition-colors"
              >
                <InstagramIcon />
                Instagram
              </a>
            </div>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>&copy; 2026 Hansai Shipping Line. All Rights Reserved.</p>
          <p>International Shipping &bull; Logistics &bull; Freight Forwarding</p>
        </div>
      </div>
    </footer>
  );
}

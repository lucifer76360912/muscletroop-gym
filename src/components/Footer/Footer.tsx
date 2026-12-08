import React from 'react';
import { ArrowUpRight, Globe, Instagram, MapPin, MessageCircle, Phone } from 'lucide-react';
import { clubConfig } from '../../data/clubConfig';
import { BrandLogo } from '../BrandLogo/BrandLogo';

export const Footer: React.FC = () => {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#E2E5E9] bg-white pt-16 pb-10">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 pb-12 border-b border-[#E2E5E9]">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-5">
            <BrandLogo tone="dark" />
            <p className="font-display text-3xl sm:text-4xl uppercase tracking-[0.02em] text-[#090A0C]">
              {clubConfig.brand.motto}
            </p>
            <p className="max-w-sm text-sm leading-relaxed text-[#5A626D]">
              {clubConfig.brand.coreMessage} High-performance training, wellness, and community at{' '}
              {clubConfig.brand.branch}.
            </p>
            <div className="pt-1">
              <a
                href="#membership"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('#membership');
                }}
                className="inline-flex items-center gap-2 rounded-sm bg-[#C6FF38] px-4 py-2.5 font-accent text-[11px] font-bold uppercase tracking-[0.16em] text-[#090A0C] transition-colors hover:bg-[#D7FF73]"
              >
                MEMBERSHIP ENQUIRY
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3 space-y-4">
            <p className="font-accent text-[11px] font-bold uppercase tracking-[0.22em] text-[#090A0C]">
              Navigation
            </p>
            <ul className="space-y-2.5">
              {clubConfig.navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(item.href);
                    }}
                    className="inline-flex items-center gap-1.5 text-sm text-[#5A626D] transition-colors hover:text-[#090A0C]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Branch Details & Verified Links */}
          <div className="md:col-span-4 space-y-4">
            <p className="font-accent text-[11px] font-bold uppercase tracking-[0.22em] text-[#090A0C]">
              Sector 17, Chandigarh
            </p>
            <ul className="space-y-3 text-sm text-[#5A626D]">
              <li>
                <a
                  href={clubConfig.contact.phoneHref}
                  className="inline-flex items-center gap-2.5 font-medium text-[#090A0C] transition-colors hover:text-[#4D7000]"
                >
                  <Phone className="h-4 w-4 shrink-0" />
                  {clubConfig.contact.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={clubConfig.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#090A0C]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" />
                  WhatsApp Enquiry
                </a>
              </li>
              <li>
                <a
                  href={clubConfig.location.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start gap-2.5 transition-colors hover:text-[#090A0C]"
                >
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{clubConfig.location.fullAddress}</span>
                </a>
              </li>
            </ul>

            {/* Verified Socials */}
            <div className="pt-3 flex flex-wrap gap-2.5">
              {clubConfig.socials.map((social) => (
                <a
                  key={social.handle}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-sm border border-[#E2E5E9] bg-[#F7F8FA] px-3 py-2 font-accent text-[11px] font-semibold text-[#090A0C] transition-colors hover:border-[#090A0C] hover:bg-[#C6FF38]"
                >
                  {social.handle.startsWith('@') ? (
                    <Instagram className="h-3.5 w-3.5" />
                  ) : (
                    <Globe className="h-3.5 w-3.5" />
                  )}
                  {social.handle}
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Statement & Copyright */}
        <div className="pt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-accent text-[11px] font-bold uppercase tracking-[0.2em] text-[#090A0C]">
            {clubConfig.brand.footerStatement}
          </p>
          <p className="text-xs text-[#5A626D]">{clubConfig.brand.copyright}</p>
        </div>
      </div>
    </footer>
  );
};

import React from 'react';
import { ArrowUpRight, Instagram, MapPin, MessageCircle, Phone } from 'lucide-react';
import { gymConfig } from '../../data/gymConfig';
import { BrandLogo } from '../BrandLogo/BrandLogo';

export const Footer: React.FC = () => {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/10 bg-[#08090B] pt-16 pb-10">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-5">
            <BrandLogo animated />
            <p className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-white">
              {gymConfig.brand.primaryTagline}
            </p>
            <p className="max-w-sm text-sm leading-relaxed text-[#A1A1AA]">
              {gymConfig.brand.name} — Strength training, hypertrophy, fat loss, personal
              coaching, and bodybuilding preparation in {gymConfig.location.shortLocation}.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C6FF36]">
              Quick Links
            </p>
            <ul className="space-y-2.5">
              {gymConfig.navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(item.href);
                    }}
                    className="inline-flex items-center gap-1.5 text-sm text-[#A1A1AA] transition-colors hover:text-[#C6FF36]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Verified Socials */}
          <div className="md:col-span-4 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C6FF36]">
              Connect &amp; Visit
            </p>
            <ul className="space-y-3 text-sm text-[#A1A1AA]">
              <li>
                <a
                  href={gymConfig.contact.phoneHref}
                  className="inline-flex items-center gap-2.5 text-white hover:text-[#C6FF36] transition-colors"
                >
                  <Phone className="h-4 w-4 text-[#C6FF36]" />
                  {gymConfig.contact.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={gymConfig.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-[#C6FF36] transition-colors"
                >
                  <MessageCircle className="h-4 w-4 text-[#C6FF36]" />
                  WhatsApp Enquiry
                </a>
              </li>
              <li>
                <a
                  href={gymConfig.location.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start gap-2.5 hover:text-[#C6FF36] transition-colors"
                >
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C6FF36]" />
                  <span>{gymConfig.location.fullAddress}</span>
                </a>
              </li>
            </ul>

            {/* Verified Instagram Handles */}
            <div className="pt-3 flex flex-wrap gap-2.5">
              {gymConfig.verifiedListing.socials.map((social) => (
                <a
                  key={social.handle}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-sm border border-white/15 bg-[#111316] px-3 py-2 text-xs font-medium text-white transition-colors hover:border-[#C6FF36] hover:text-[#C6FF36]"
                >
                  <Instagram className="h-3.5 w-3.5 text-[#C6FF36]" />
                  {social.handle}
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A1A1AA]">
          <p>{gymConfig.brand.copyright}</p>
          <p className="uppercase tracking-[0.2em] text-white/60">
            {gymConfig.location.shortLocation} · BUILT NOT BORN
          </p>
        </div>
      </div>
    </footer>
  );
};

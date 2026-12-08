import React from 'react';
import { MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import { clubConfig } from '../../data/clubConfig';
import { MagneticButton } from '../ui/MagneticButton';

export const LocationContact: React.FC = () => {
  return (
    <section
      id="contact"
      className="relative bg-[#F7F8FA] py-24 sm:py-32 lg:py-36 border-b border-[#E2E5E9]"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Heading */}
        <div className="mb-12 sm:mb-16 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="mb-4 inline-flex items-center gap-2.5 rounded-sm bg-[#090A0C] px-3 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#C6FF38]" />
              <span className="font-accent text-[10px] font-bold uppercase tracking-[0.24em] text-[#C6FF38]">
                08 · LOCATION &amp; CONTACT
              </span>
            </div>

            <h2 className="font-display text-[clamp(2.8rem,6vw,5.4rem)] uppercase leading-[0.9] tracking-[-0.02em] text-[#090A0C]">
              FIND YOUR{' '}
              <span className="inline-block bg-[#C6FF38] px-2.5 text-[#090A0C]">OCTANE.</span>
            </h2>
          </div>

          <p className="font-accent text-xs font-semibold uppercase tracking-[0.2em] text-[#5A626D]">
            SECTOR 17D · CHANDIGARH, INDIA
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Exact Sector 17 Details */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-sm border border-[#E2E5E9] bg-white p-7 sm:p-9 shadow-[0_16px_44px_rgba(9,10,12,0.05)] space-y-8">
            <div className="space-y-7">
              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-[#090A0C] text-[#C6FF38]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-accent text-[10px] font-bold uppercase tracking-[0.22em] text-[#5A626D]">
                    Club Address
                  </p>
                  <div className="mt-2 space-y-0.5 text-sm sm:text-base leading-relaxed text-[#090A0C]">
                    <p className="font-display text-2xl tracking-[0.03em]">
                      {clubConfig.location.addressLines[0]}
                    </p>
                    <p className="text-[#24282D]">{clubConfig.location.addressLines[1]}</p>
                    <p className="text-[#24282D]">{clubConfig.location.addressLines[2]}</p>
                    <p className="text-[#24282D]">{clubConfig.location.addressLines[3]}</p>
                  </div>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4 border-t border-[#E2E5E9] pt-7">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-[#090A0C] text-[#C6FF38]">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-accent text-[10px] font-bold uppercase tracking-[0.22em] text-[#5A626D]">
                    Direct Phone
                  </p>
                  <a
                    href={clubConfig.contact.phoneHref}
                    className="mt-1.5 inline-block font-display text-3xl tracking-[0.04em] text-[#090A0C] transition-colors hover:text-[#4D7000]"
                  >
                    {clubConfig.contact.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-[#E2E5E9]">
              <MagneticButton
                variant="lime"
                href={clubConfig.location.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full !px-3.5 !py-3.5 text-[11px]"
              >
                <Navigation className="h-3.5 w-3.5" />
                GET DIRECTIONS
              </MagneticButton>

              <MagneticButton
                variant="obsidian"
                href={clubConfig.contact.phoneHref}
                className="w-full !px-3.5 !py-3.5 text-[11px]"
              >
                <Phone className="h-3.5 w-3.5" />
                CALL NOW
              </MagneticButton>

              <MagneticButton
                variant="outlineLight"
                href={clubConfig.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full !px-3.5 !py-3.5 text-[11px]"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                WHATSAPP
              </MagneticButton>
            </div>
          </div>

          {/* Right: Embedded Google Map */}
          <div className="lg:col-span-7 relative min-h-[380px] sm:min-h-[460px] overflow-hidden rounded-sm border border-[#E2E5E9] bg-white p-2 shadow-[0_16px_44px_rgba(9,10,12,0.05)]">
            <div className="relative h-full w-full min-h-[364px] sm:min-h-[444px] overflow-hidden rounded-sm">
              <iframe
                title="Octane Wellness Club Sector 17 Chandigarh on Google Maps"
                src={clubConfig.location.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full min-h-[364px] sm:min-h-[444px] border-0 grayscale-[20%] contrast-[1.04]"
                allowFullScreen
              />
              <a
                href={clubConfig.location.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-4 left-4 rounded-sm border border-[#090A0C]/15 bg-white/95 px-4 py-2.5 font-accent text-[11px] font-bold uppercase tracking-[0.16em] text-[#090A0C] shadow-md backdrop-blur-md transition-colors hover:bg-[#C6FF38]"
              >
                Open Sector 17 in Google Maps ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

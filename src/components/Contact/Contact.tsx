import React from 'react';
import { Clock, MapPin, MessageCircle, Navigation, Phone, Star } from 'lucide-react';
import { gymConfig } from '../../data/gymConfig';
import { MagneticButton } from '../ui/MagneticButton';

export const Contact: React.FC = () => {
  return (
    <section
      id="contact"
      className="relative border-t border-white/10 bg-[#111316] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Heading */}
        <div className="mb-12 sm:mb-16 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-[#C6FF36]">
              09 · CONTACT &amp; LOCATION
            </p>
            <h2 className="font-display text-[clamp(2.2rem,5.5vw,4.5rem)] font-bold uppercase leading-[0.95] tracking-[-0.03em] text-white">
              FIND YOUR STRENGTH.
              <span className="mt-1 block text-[#C6FF36]">FIND US.</span>
            </h2>
          </div>

          <div className="inline-flex items-center gap-2 rounded-sm border border-white/10 bg-[#08090B] px-4 py-2.5 text-xs text-white">
            <Star className="h-4 w-4 fill-[#C6FF36] text-[#C6FF36]" />
            <span>
              <strong>{gymConfig.verifiedListing.googleRating}</strong> / 5.0 ·{' '}
              {gymConfig.verifiedListing.totalReviews} Verified Google Reviews
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Verified Contact & Operating Hours */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-sm border border-white/10 bg-[#08090B] p-6 sm:p-8 space-y-8">
            <div className="space-y-6">
              {/* Address */}
              <div className="flex items-start gap-3.5">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#C6FF36]" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A1A1AA]">
                    Gym Address
                  </p>
                  <p className="mt-1.5 font-display text-lg font-bold text-white">
                    {gymConfig.brand.name}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-[#A1A1AA]">
                    {gymConfig.location.fullAddress}
                  </p>
                  <p className="mt-1 text-xs text-white/60">{gymConfig.location.floorNote}</p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-3.5">
                <Phone className="mt-1 h-5 w-5 shrink-0 text-[#C6FF36]" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A1A1AA]">
                    Direct Contact
                  </p>
                  <a
                    href={gymConfig.contact.phoneHref}
                    className="mt-1.5 inline-block font-display text-xl font-bold text-white hover:text-[#C6FF36] transition-colors"
                  >
                    {gymConfig.contact.phoneDisplay}
                  </a>
                </div>
              </div>

              {/* Verified Operating Hours */}
              <div className="flex items-start gap-3.5">
                <Clock className="mt-1 h-5 w-5 shrink-0 text-[#C6FF36]" />
                <div className="w-full">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A1A1AA]">
                    Verified Opening Hours
                  </p>
                  <div className="mt-2 space-y-2 text-sm">
                    {gymConfig.verifiedListing.openingHours.map((row) => (
                      <div
                        key={row.days}
                        className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2 last:border-b-0 last:pb-0"
                      >
                        <span className="text-white font-medium">{row.days}</span>
                        {row.isClosed ? (
                          <span className="text-[#A1A1AA]">Closed</span>
                        ) : (
                          <span className="text-[#C6FF36] font-medium">
                            {row.morning} &amp; {row.evening}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <MagneticButton
                variant="primary"
                href={gymConfig.contact.phoneHref}
                className="w-full !px-4 !py-3.5"
              >
                <Phone className="h-4 w-4" />
                CALL NOW
              </MagneticButton>

              <MagneticButton
                variant="ghost"
                href={gymConfig.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full !px-4 !py-3.5"
              >
                <MessageCircle className="h-4 w-4 text-[#C6FF36]" />
                WHATSAPP
              </MagneticButton>

              <MagneticButton
                variant="ghost"
                href={gymConfig.location.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full !px-4 !py-3.5"
              >
                <Navigation className="h-4 w-4 text-[#C6FF36]" />
                DIRECTIONS
              </MagneticButton>
            </div>
          </div>

          {/* Right: Actual Business Google Maps Embed */}
          <div className="lg:col-span-7 relative min-h-[360px] sm:min-h-[440px] overflow-hidden rounded-sm border border-white/10 bg-[#08090B]">
            <iframe
              title="MUSCLETROOP GYM Location on Google Maps — Kurali, Punjab"
              src={gymConfig.location.googleMapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full min-h-[360px] sm:min-h-[440px] border-0 grayscale contrast-125 invert-[0.9] hue-rotate-180 opacity-90"
              allowFullScreen
            />
            <a
              href={gymConfig.location.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute bottom-4 left-4 rounded-sm border border-white/15 bg-[#08090B]/90 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-md transition-colors hover:border-[#C6FF36] hover:text-[#C6FF36]"
            >
              Open Exact Listing in Google Maps ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

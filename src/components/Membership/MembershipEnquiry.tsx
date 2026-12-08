import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  CalendarCheck,
  CheckCircle2,
  Loader2,
  MessageCircle,
} from 'lucide-react';
import { clubConfig } from '../../data/clubConfig';

interface MembershipEnquiryProps {
  preselectedGoal?: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  goal?: string;
  preferredTime?: string;
}

function isValidIndianMobile(raw: string): boolean {
  const cleaned = raw.replace(/[\s\-()]/g, '');
  return /^(\+91|91|0)?[6-9]\d{9}$/.test(cleaned);
}

export const MembershipEnquiry: React.FC<MembershipEnquiryProps> = ({
  preselectedGoal,
}) => {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [goal, setGoal] = useState<string>(clubConfig.membership.goals[0]);
  const [preferredTime, setPreferredTime] = useState<string>(
    clubConfig.membership.preferredTimes[0]
  );
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submissionState, setSubmissionState] = useState<{
    whatsappUrl: string;
    channel: 'api' | 'whatsapp';
  } | null>(null);

  useEffect(() => {
    if (
      preselectedGoal &&
      (clubConfig.membership.goals as readonly string[]).includes(preselectedGoal)
    ) {
      setGoal(preselectedGoal);
    }
  }, [preselectedGoal]);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};

    if (fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (!isValidIndianMobile(phone)) {
      nextErrors.phone =
        'Please enter a valid 10-digit Indian mobile number (e.g. +91 98XXX XXXXX).';
    }
    if (!goal) {
      nextErrors.goal = 'Please choose your fitness goal.';
    }
    if (!preferredTime) {
      nextErrors.preferredTime = 'Please select your preferred contact time.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildWhatsAppUrl = (type: 'membership' | 'visit') => {
    const intro =
      type === 'visit'
        ? 'Hello Octane Wellness Club (Sector 17, Chandigarh), I would like to ask about a club visit.'
        : 'Hello Octane Wellness Club (Sector 17, Chandigarh), I would like to request membership information.';

    const lines = [intro];
    if (fullName.trim()) lines.push(`Name: ${fullName.trim()}`);
    if (phone.trim()) lines.push(`Phone: ${phone.trim()}`);
    if (type === 'membership') {
      lines.push(`Fitness Goal: ${goal}`);
      lines.push(`Preferred Contact Time: ${preferredTime}`);
    }
    if (message.trim()) {
      lines.push(`Message: ${message.trim()}`);
    }

    return `${clubConfig.contact.whatsappUrl}?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    const whatsappUrl = buildWhatsAppUrl('membership');

    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName.trim(),
          phone: phone.trim(),
          goal,
          preferredTime,
          message: message.trim(),
          enquiryType: 'membership',
        }),
      });

      if (response.ok) {
        setSubmissionState({ whatsappUrl, channel: 'api' });
      } else {
        setSubmissionState({ whatsappUrl, channel: 'whatsapp' });
      }
    } catch {
      setSubmissionState({ whatsappUrl, channel: 'whatsapp' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="membership"
      className="relative bg-white py-24 sm:py-32 lg:py-36 border-b border-[#E2E5E9]"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Editorial Narrative + Club Visit CTA */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <div className="mb-4 inline-flex items-center gap-2.5 rounded-sm bg-[#090A0C] px-3 py-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#C6FF38]" />
                <span className="font-accent text-[10px] font-bold uppercase tracking-[0.24em] text-[#C6FF38]">
                  {clubConfig.membership.eyebrow}
                </span>
              </div>

              <h2 className="font-display text-[clamp(2.8rem,6vw,5.2rem)] uppercase leading-[0.9] tracking-[-0.02em] text-[#090A0C]">
                YOUR NEXT LEVEL
                <br />
                STARTS{' '}
                <span className="inline-block bg-[#C6FF38] px-2.5 text-[#090A0C]">HERE.</span>
              </h2>

              <p className="mt-6 max-w-md text-base leading-relaxed text-[#5A626D]">
                {clubConfig.membership.copy}
              </p>
            </div>

            {/* Separate CTA: ASK ABOUT A CLUB VISIT */}
            <div className="rounded-sm border border-[#E2E5E9] bg-[#F7F8FA] p-6 sm:p-7 space-y-4">
              <div className="flex items-center gap-2.5">
                <CalendarCheck className="h-5 w-5 text-[#090A0C]" />
                <p className="font-accent text-xs font-bold uppercase tracking-[0.2em] text-[#090A0C]">
                  SECTOR 17 CLUB DESK
                </p>
              </div>
              <p className="text-sm leading-relaxed text-[#5A626D]">
                Prefer to tour the space in person at Shopping Plaza, Sector 17D? Connect with our
                desk directly to arrange a convenient visit time.
              </p>
              <a
                href={buildWhatsAppUrl('visit')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-sm border border-[#090A0C] bg-white px-5 py-3.5 font-accent text-xs font-bold uppercase tracking-[0.16em] text-[#090A0C] transition-all duration-300 hover:bg-[#090A0C] hover:text-[#F7F8FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6FF38]"
              >
                {clubConfig.membership.visitCta}
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Right Column: Luxury White Architectural Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-sm border border-[#E2E5E9] bg-[#F7F8FA] p-6 sm:p-8 lg:p-10 shadow-[0_20px_50px_rgba(9,10,12,0.05)] space-y-6"
            >
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="octane-full-name"
                    className="block font-accent text-[11px] font-bold uppercase tracking-[0.18em] text-[#090A0C] mb-2"
                  >
                    Full Name <span className="text-[#090A0C]">*</span>
                  </label>
                  <input
                    id="octane-full-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                    }}
                    placeholder="Enter your full name"
                    className={`w-full rounded-sm border bg-white px-4 py-3.5 text-sm text-[#090A0C] placeholder:text-[#8D969F] focus:outline-none focus:ring-2 focus:ring-[#C6FF38] ${
                      errors.fullName ? 'border-red-600' : 'border-[#E2E5E9]'
                    }`}
                    aria-invalid={Boolean(errors.fullName)}
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      {errors.fullName}
                    </p>
                  )}
                </div>

                {/* Indian Mobile Phone Number */}
                <div>
                  <label
                    htmlFor="octane-phone"
                    className="block font-accent text-[11px] font-bold uppercase tracking-[0.18em] text-[#090A0C] mb-2"
                  >
                    Phone Number <span className="text-[#090A0C]">*</span>
                  </label>
                  <input
                    id="octane-phone"
                    type="tel"
                    inputMode="tel"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errors.phone) setErrors({ ...errors, phone: undefined });
                    }}
                    placeholder="+91 98XXX XXXXX"
                    className={`w-full rounded-sm border bg-white px-4 py-3.5 text-sm text-[#090A0C] placeholder:text-[#8D969F] focus:outline-none focus:ring-2 focus:ring-[#C6FF38] ${
                      errors.phone ? 'border-red-600' : 'border-[#E2E5E9]'
                    }`}
                    aria-invalid={Boolean(errors.phone)}
                  />
                  {errors.phone && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              {/* Fitness Goal */}
              <div>
                <span className="block font-accent text-[11px] font-bold uppercase tracking-[0.18em] text-[#090A0C] mb-2.5">
                  Fitness Goal *
                </span>
                <div className="flex flex-wrap gap-2">
                  {clubConfig.membership.goals.map((item) => {
                    const selected = goal === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setGoal(item)}
                        className={`rounded-sm px-3.5 py-2.5 font-accent text-[11px] font-semibold uppercase tracking-[0.12em] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6FF38] ${
                          selected
                            ? 'bg-[#090A0C] text-[#C6FF38] border border-[#090A0C]'
                            : 'border border-[#E2E5E9] bg-white text-[#5A626D] hover:border-[#090A0C] hover:text-[#090A0C]'
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Preferred Contact Time */}
              <div>
                <span className="block font-accent text-[11px] font-bold uppercase tracking-[0.18em] text-[#090A0C] mb-2.5">
                  Preferred Contact Time *
                </span>
                <div className="grid grid-cols-3 gap-2.5">
                  {clubConfig.membership.preferredTimes.map((slot) => {
                    const selected = preferredTime === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setPreferredTime(slot)}
                        className={`rounded-sm py-3 font-accent text-[11px] font-semibold uppercase tracking-[0.14em] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6FF38] ${
                          selected
                            ? 'bg-[#090A0C] text-[#C6FF38] border border-[#090A0C]'
                            : 'border border-[#E2E5E9] bg-white text-[#5A626D] hover:border-[#090A0C] hover:text-[#090A0C]'
                        }`}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="octane-message"
                  className="block font-accent text-[11px] font-bold uppercase tracking-[0.18em] text-[#090A0C] mb-2"
                >
                  Message <span className="text-[#8D969F] font-normal">(Optional)</span>
                </label>
                <textarea
                  id="octane-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your goals, training background, or questions for our Sector 17 team..."
                  className="w-full rounded-sm border border-[#E2E5E9] bg-white px-4 py-3 text-sm text-[#090A0C] placeholder:text-[#8D969F] focus:outline-none focus:ring-2 focus:ring-[#C6FF38]"
                />
              </div>

              {/* Submit Button */}
              <div className="pt-1 flex flex-col sm:flex-row gap-3">
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex flex-1 items-center justify-center gap-2.5 rounded-sm bg-[#C6FF38] px-6 py-4 font-accent text-xs font-bold uppercase tracking-[0.16em] text-[#090A0C] transition-all duration-300 hover:bg-[#D7FF73] shadow-[0_10px_28px_rgba(198,255,54,0.28)] disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#090A0C]"
                >
                  {submitting ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <ArrowUpRight className="h-4 w-4" />
                  )}
                  {clubConfig.membership.primaryCta}
                </button>

                <a
                  href={buildWhatsAppUrl('membership')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-sm border border-[#E2E5E9] bg-white px-5 py-4 font-accent text-xs font-bold uppercase tracking-[0.14em] text-[#090A0C] transition-colors hover:border-[#090A0C]"
                >
                  <MessageCircle className="h-4 w-4" />
                  WHATSAPP
                </a>
              </div>

              {/* Post-Submission Honest Feedback */}
              {submissionState && (
                <div
                  role="status"
                  className="rounded-sm border border-[#090A0C]/20 bg-white p-4 sm:p-5 text-sm text-[#090A0C]"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#4D7000]" />
                    <div className="space-y-2">
                      <p className="font-accent text-xs font-bold uppercase tracking-[0.16em] text-[#090A0C]">
                        {submissionState.channel === 'api'
                          ? 'Enquiry Submitted Successfully'
                          : 'WhatsApp Enquiry Ready'}
                      </p>
                      <p className="text-xs sm:text-sm leading-relaxed text-[#5A626D]">
                        {submissionState.channel === 'api'
                          ? 'Your membership enquiry details have been validated and logged. For an immediate response from Sector 17, you can also open the pre-filled WhatsApp message below:'
                          : 'Your details are validated. Send your pre-filled enquiry directly to Octane Wellness Club on WhatsApp below:'}
                      </p>
                      <a
                        href={submissionState.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-sm bg-[#090A0C] px-4 py-2 font-accent text-[11px] font-bold uppercase tracking-[0.14em] text-[#C6FF38] transition-colors hover:bg-[#24282D]"
                      >
                        OPEN WHATSAPP ENQUIRY (+91 72680 90909)
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

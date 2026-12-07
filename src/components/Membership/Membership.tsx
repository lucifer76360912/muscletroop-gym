import React, { useEffect, useState } from 'react';
import { ArrowUpRight, CheckCircle2, MessageCircle, AlertCircle } from 'lucide-react';
import { gymConfig } from '../../data/gymConfig';

interface MembershipProps {
  preselectedGoal?: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  goal?: string;
  preferredTime?: string;
}

export const Membership: React.FC<MembershipProps> = ({ preselectedGoal }) => {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [goal, setGoal] = useState<string>(gymConfig.membershipForm.goals[0]);
  const [preferredTime, setPreferredTime] = useState<string>(
    gymConfig.membershipForm.preferredTimes[0]
  );
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [whatsappHref, setWhatsappHref] = useState<string | null>(null);

  useEffect(() => {
    if (
      preselectedGoal &&
      (gymConfig.membershipForm.goals as readonly string[]).includes(preselectedGoal)
    ) {
      setGoal(preselectedGoal);
    }
  }, [preselectedGoal]);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    const trimmedName = fullName.trim();
    const cleanedPhone = phone.replace(/[\s\-()]/g, '');

    if (trimmedName.length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (!/^(\+?\d{10,14})$/.test(cleanedPhone)) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (!goal) {
      nextErrors.goal = 'Please select your fitness goal.';
    }
    if (!preferredTime) {
      nextErrors.preferredTime = 'Please select your preferred training time.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildWhatsAppUrl = () => {
    const lines = [
      `Hello MUSCLETROOP GYM, I would like to enquire about gym membership.`,
      `Name: ${fullName.trim()}`,
      `Phone: ${phone.trim()}`,
      `Fitness Goal: ${goal}`,
      `Preferred Time: ${preferredTime}`,
    ];
    if (message.trim()) {
      lines.push(`Message: ${message.trim()}`);
    }
    const text = encodeURIComponent(lines.join('\n'));
    return `${gymConfig.contact.whatsappUrl}?text=${text}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const url = buildWhatsAppUrl();
    setWhatsappHref(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="membership"
      className="relative border-t border-white/10 bg-[#08090B] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Narrative */}
          <div className="lg:col-span-5">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-[#C6FF36]">
              08 · MEMBERSHIP ENQUIRY
            </p>
            <h2 className="font-display text-[clamp(2.4rem,5.5vw,4.6rem)] font-bold uppercase leading-[0.94] tracking-[-0.03em] text-white">
              YOUR JOURNEY
              <span className="mt-1 block text-[#C6FF36]">STARTS HERE.</span>
            </h2>

            <p className="mt-6 text-sm sm:text-base leading-relaxed text-[#A1A1AA]">
              Membership plans and personal training guidance are tailored directly at our Kurali
              desk based on your schedule and fitness goals. Submit your details below to send an
              instant enquiry directly to MUSCLETROOP GYM on WhatsApp.
            </p>

            {/* Verified Timings Reminder */}
            <div className="mt-8 rounded-sm border border-white/10 bg-[#111316] p-6 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6FF36]">
                TRAINING SESSIONS · KURALI
              </p>
              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-between border-b border-white/10 pb-2">
                  <span className="text-[#A1A1AA]">Monday – Saturday (Morning)</span>
                  <span className="font-semibold text-white">5:00 AM – 11:00 AM</span>
                </div>
                <div className="flex items-center justify-between border-b border-white/10 pb-2">
                  <span className="text-[#A1A1AA]">Monday – Saturday (Evening)</span>
                  <span className="font-semibold text-white">4:00 PM – 9:00 PM</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#A1A1AA]">Sunday</span>
                  <span className="font-semibold text-white/60">Closed</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Interactive Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-sm border border-white/10 bg-[#111316] p-6 sm:p-8 lg:p-10 space-y-6"
            >
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="enquiry-name"
                    className="block text-xs font-semibold uppercase tracking-[0.18em] text-white mb-2"
                  >
                    Full Name <span className="text-[#C6FF36]">*</span>
                  </label>
                  <input
                    id="enquiry-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                    }}
                    placeholder="Enter your full name"
                    className={`w-full rounded-sm border bg-[#08090B] px-4 py-3.5 text-sm text-white placeholder:text-white/35 focus:outline-none focus:ring-2 focus:ring-[#C6FF36] ${
                      errors.fullName ? 'border-red-500' : 'border-white/15'
                    }`}
                    aria-invalid={Boolean(errors.fullName)}
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      {errors.fullName}
                    </p>
                  )}
                </div>

                {/* Phone Number */}
                <div>
                  <label
                    htmlFor="enquiry-phone"
                    className="block text-xs font-semibold uppercase tracking-[0.18em] text-white mb-2"
                  >
                    Phone Number <span className="text-[#C6FF36]">*</span>
                  </label>
                  <input
                    id="enquiry-phone"
                    type="tel"
                    inputMode="tel"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errors.phone) setErrors({ ...errors, phone: undefined });
                    }}
                    placeholder="e.g. +91 98XXX XXXXX"
                    className={`w-full rounded-sm border bg-[#08090B] px-4 py-3.5 text-sm text-white placeholder:text-white/35 focus:outline-none focus:ring-2 focus:ring-[#C6FF36] ${
                      errors.phone ? 'border-red-500' : 'border-white/15'
                    }`}
                    aria-invalid={Boolean(errors.phone)}
                  />
                  {errors.phone && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              {/* Fitness Goal */}
              <div>
                <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-white mb-2.5">
                  Fitness Goal <span className="text-[#C6FF36]">*</span>
                </span>
                <div className="flex flex-wrap gap-2">
                  {gymConfig.membershipForm.goals.map((item) => {
                    const selected = goal === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setGoal(item)}
                        className={`rounded-sm px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6FF36] ${
                          selected
                            ? 'bg-[#C6FF36] text-[#08090B]'
                            : 'border border-white/15 bg-[#08090B] text-[#A1A1AA] hover:border-white/35 hover:text-white'
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Preferred Training Time */}
              <div>
                <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-white mb-2.5">
                  Preferred Training Time <span className="text-[#C6FF36]">*</span>
                </span>
                <div className="grid grid-cols-3 gap-2.5">
                  {gymConfig.membershipForm.preferredTimes.map((slot) => {
                    const selected = preferredTime === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setPreferredTime(slot)}
                        className={`rounded-sm py-3 text-xs font-semibold uppercase tracking-[0.14em] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6FF36] ${
                          selected
                            ? 'bg-[#C6FF36] text-[#08090B]'
                            : 'border border-white/15 bg-[#08090B] text-[#A1A1AA] hover:border-white/35 hover:text-white'
                        }`}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Optional Message */}
              <div>
                <label
                  htmlFor="enquiry-message"
                  className="block text-xs font-semibold uppercase tracking-[0.18em] text-white mb-2"
                >
                  Message <span className="text-[#A1A1AA] font-normal">(Optional)</span>
                </label>
                <textarea
                  id="enquiry-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share any training experience, questions, or goals..."
                  className="w-full rounded-sm border border-white/15 bg-[#08090B] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:outline-none focus:ring-2 focus:ring-[#C6FF36]"
                />
              </div>

              {/* Submit Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2.5 rounded-sm bg-[#C6FF36] px-6 py-4 font-display text-sm font-bold uppercase tracking-[0.16em] text-[#08090B] transition-all duration-300 hover:bg-[#D7FF73] hover:shadow-[0_0_28px_rgba(198,255,54,0.3)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6FF36]"
                >
                  <MessageCircle className="h-4 w-4" />
                  ENQUIRE NOW VIA WHATSAPP
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>

              {/* Honest WhatsApp Confirmation Notice */}
              {whatsappHref && (
                <div
                  role="status"
                  className="rounded-sm border border-[#C6FF36]/40 bg-[#C6FF36]/10 p-4 text-xs sm:text-sm text-white"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C6FF36]" />
                    <div className="space-y-2">
                      <p className="font-semibold text-[#C6FF36]">
                        WhatsApp enquiry prepared for +91 75086 70205
                      </p>
                      <p className="text-[#A1A1AA]">
                        Complete sending your pre-filled message in WhatsApp. If WhatsApp did not
                        open automatically, use the direct link below:
                      </p>
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-display text-xs font-bold uppercase tracking-[0.14em] text-[#C6FF36] underline underline-offset-4"
                      >
                        OPEN WHATSAPP ENQUIRY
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

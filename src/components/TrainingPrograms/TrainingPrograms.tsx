import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { clubConfig } from '../../data/clubConfig';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface TrainingProgramsProps {
  onSelectGoalForEnquiry: (goal: string) => void;
}

export const TrainingPrograms: React.FC<TrainingProgramsProps> = ({
  onSelectGoalForEnquiry,
}) => {
  const reducedMotion = useReducedMotion();

  const handleExplore = (goalValue: string) => {
    onSelectGoalForEnquiry(goalValue);
    const el = document.querySelector('#membership');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="training"
      className="relative bg-white py-24 sm:py-32 lg:py-36 border-b border-[#E2E5E9]"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Section Heading */}
        <div className="mb-14 sm:mb-16 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="mb-4 inline-flex items-center gap-2.5 rounded-sm bg-[#090A0C] px-3 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#C6FF38]" />
              <span className="font-accent text-[10px] font-bold uppercase tracking-[0.24em] text-[#C6FF38]">
                {clubConfig.programs.eyebrow}
              </span>
            </div>

            <h2 className="font-display text-[clamp(2.8rem,6vw,5.4rem)] uppercase leading-[0.9] tracking-[-0.02em] text-[#090A0C]">
              FIND YOUR WAY
              <br />
              TO <span className="inline-block bg-[#C6FF38] px-2.5 text-[#090A0C]">STRONGER.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-base leading-relaxed text-[#5A626D]">
            {clubConfig.programs.subtext}
          </p>
        </div>

        {/* 6 Training Program Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {clubConfig.programs.items.map((program, idx) => (
            <motion.article
              key={program.id}
              initial={reducedMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.6,
                delay: idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group flex flex-col overflow-hidden rounded-sm border border-[#E2E5E9] bg-[#F7F8FA] transition-all duration-300 hover:border-[#090A0C] hover:bg-white hover:shadow-[0_20px_48px_rgba(9,10,12,0.08)]"
            >
              {/* Image Header */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#141619]">
                <img
                  src={program.image}
                  alt={program.alt}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#090A0C]/70 via-transparent to-transparent" />

                <div className="absolute top-4 left-4 flex items-center gap-2 rounded-sm bg-[#090A0C]/85 px-2.5 py-1 backdrop-blur-md">
                  <span className="font-accent text-[10px] font-bold tracking-[0.2em] text-[#C6FF38]">
                    {program.code}
                  </span>
                  <span className="h-2.5 w-px bg-white/25" />
                  <span className="font-accent text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F7F8FA]">
                    {program.subtitle}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  <h3 className="font-display text-3xl uppercase tracking-[0.01em] text-[#090A0C]">
                    {program.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#5A626D]">
                    {program.description}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-[#E2E5E9]">
                  <button
                    type="button"
                    onClick={() => handleExplore(program.goalValue)}
                    className="inline-flex w-full items-center justify-between font-accent text-xs font-bold uppercase tracking-[0.16em] text-[#090A0C] transition-colors group-hover:text-[#090A0C] focus-visible:outline-none focus-visible:underline"
                  >
                    <span>EXPLORE PROGRAM</span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-sm border border-[#E2E5E9] bg-white text-[#090A0C] transition-all duration-300 group-hover:border-[#C6FF38] group-hover:bg-[#C6FF38]">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

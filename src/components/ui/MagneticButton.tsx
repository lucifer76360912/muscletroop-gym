import React, { useRef, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface MagneticButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: 'lime' | 'obsidian' | 'outlineLight' | 'outlineDark';
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  ariaLabel?: string;
  target?: string;
  rel?: string;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  href,
  onClick,
  variant = 'lime',
  className = '',
  type = 'button',
  ariaLabel,
  target,
  rel,
}) => {
  const ref = useRef<HTMLElement | null>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const reducedMotion = useReducedMotion();

  const handleMouseMove = (e: React.MouseEvent) => {
    if (reducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.2;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.2;
    setOffset({ x, y });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const baseStyles =
    'relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-sm font-accent text-xs font-bold uppercase tracking-[0.16em] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6FF38] focus-visible:ring-offset-2 group cursor-pointer';

  const variantStyles = {
    lime: 'bg-[#C6FF38] text-[#090A0C] px-7 py-4 hover:bg-[#D7FF73] shadow-[0_10px_28px_rgba(198,255,54,0.22)] hover:shadow-[0_14px_34px_rgba(198,255,54,0.34)]',
    obsidian:
      'bg-[#090A0C] text-[#F7F8FA] px-7 py-4 hover:text-[#090A0C] border border-[#090A0C] shadow-[0_10px_24px_rgba(9,10,12,0.12)]',
    outlineLight:
      'border border-[#090A0C]/20 bg-white text-[#090A0C] px-7 py-4 hover:border-[#090A0C] hover:bg-[#F7F8FA]',
    outlineDark:
      'border border-white/30 bg-white/[0.06] text-[#F7F8FA] backdrop-blur-md px-7 py-4 hover:border-[#C6FF38] hover:text-[#090A0C]',
  }[variant];

  const fillLayer =
    variant === 'obsidian' || variant === 'outlineDark' ? (
      <span
        className="pointer-events-none absolute inset-0 -translate-x-full bg-[#C6FF38] transition-transform duration-300 ease-out group-hover:translate-x-0"
        aria-hidden="true"
      />
    ) : null;

  const content = (
    <>
      {fillLayer}
      <span className="relative z-10 inline-flex items-center gap-2.5">{children}</span>
    </>
  );

  const style: React.CSSProperties = {
    transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
  };

  if (href) {
    return (
      <a
        ref={(el) => {
          ref.current = el;
        }}
        href={href}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={style}
        className={`${baseStyles} ${variantStyles} ${className}`}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      ref={(el) => {
        ref.current = el;
      }}
      type={type}
      onClick={onClick}
      aria-label={ariaLabel}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={style}
      className={`${baseStyles} ${variantStyles} ${className}`}
    >
      {content}
    </button>
  );
};

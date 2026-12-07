import React, { useRef, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface MagneticButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'ghost';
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
  variant = 'primary',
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
    const x = (e.clientX - rect.left - rect.width / 2) * 0.22;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.22;
    setOffset({ x, y });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const baseStyles =
    'relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-sm font-display text-xs sm:text-sm font-bold uppercase tracking-[0.14em] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6FF36] focus-visible:ring-offset-2 focus-visible:ring-offset-[#08090B] group cursor-pointer';

  const variantStyles = {
    primary:
      'bg-[#C6FF36] text-[#08090B] px-6 py-3.5 hover:bg-[#D7FF73] shadow-[0_0_24px_rgba(198,255,54,0.18)] hover:shadow-[0_0_32px_rgba(198,255,54,0.34)]',
    secondary:
      'border border-white/20 bg-white/[0.03] text-white px-6 py-3.5 hover:border-[#C6FF36] hover:text-[#08090B]',
    ghost:
      'border border-white/10 bg-[#17191D] text-white px-5 py-3 hover:border-[#C6FF36]/70 hover:text-[#C6FF36]',
  }[variant];

  const fillLayer =
    variant === 'secondary' ? (
      <span
        className="pointer-events-none absolute inset-0 -translate-x-full bg-[#C6FF36] transition-transform duration-300 ease-out group-hover:translate-x-0"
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

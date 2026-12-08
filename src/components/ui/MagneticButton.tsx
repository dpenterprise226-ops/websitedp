"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface MagneticButtonProps {
  href?: string;
  onClick?: () => void;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "light";
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}

export function MagneticButton({
  href,
  onClick,
  children,
  variant = "primary",
  className = "",
  type = "button",
  disabled = false,
}: MagneticButtonProps) {
  const btnRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const el = btnRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.18;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.18;
    el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };

  const handleMouseLeave = () => {
    const el = btnRef.current;
    if (!el) return;
    el.style.transform = "translate3d(0, 0, 0)";
  };

  const baseStyles =
    "group inline-flex items-center gap-3 rounded-full px-7 py-3.5 text-sm font-semibold tracking-wide transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#19F0A0]";

  const variants = {
    primary: "bg-[#19F0A0] text-[#05090D] hover:bg-[#0DB9B5]",
    secondary:
      "border border-[#E6F2EF]/35 bg-transparent text-[#E6F2EF] hover:border-[#19F0A0] hover:bg-[#19F0A0] hover:text-[#05090D]",
    light:
      "border border-[#05090D]/25 bg-transparent text-[#05090D] hover:border-[#05090D] hover:bg-[#05090D] hover:text-[#E6F2EF]",
  };

  const content = (
    <span className="inline-flex items-center gap-3">
      <span>{children}</span>
      <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1" />
    </span>
  );

  return (
    <div
      ref={btnRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-block transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
    >
      {href ? (
        <Link href={href} className={`${baseStyles} ${variants[variant]} ${className}`}>
          {content}
        </Link>
      ) : (
        <button
          type={type}
          onClick={onClick}
          disabled={disabled}
          className={`${baseStyles} ${variants[variant]} ${className} disabled:opacity-50`}
        >
          {content}
        </button>
      )}
    </div>
  );
}

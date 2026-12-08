import React from "react";

interface LogoProps {
  variant?: "light" | "dark";
  symbolOnly?: boolean;
  className?: string;
}

export function Logo({
  variant = "light",
  symbolOnly = false,
  className = "h-8 w-auto",
}: LogoProps) {
  const textColor = variant === "light" ? "#E6F2EF" : "#05090D";

  if (symbolOnly) {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 100 100"
        className={className}
        aria-label="DP INTECH"
      >
        <defs>
          <linearGradient id="dp-grad-sym" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="100" y2="100">
            <stop offset="0" stopColor="#19F0A0" />
            <stop offset=".55" stopColor="#0DB9B5" />
            <stop offset="1" stopColor="#2A6BFF" />
          </linearGradient>
        </defs>
        <path d="M6 27A21 21 0 0 1 27 6H47V47H6Z" fill="url(#dp-grad-sym)" />
        <path d="M53 6H73A21 21 0 0 1 94 27V47H53Z" fill="url(#dp-grad-sym)" />
        <path d="M6 53H47V94H27A21 21 0 0 1 6 73Z" fill="url(#dp-grad-sym)" />
        <circle cx="73.5" cy="73.5" r="15" fill="#19F0A0" />
      </svg>
    );
  }

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 100 100"
        className="h-full w-auto shrink-0"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="dp-grad-logo" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="100" y2="100">
            <stop offset="0" stopColor="#19F0A0" />
            <stop offset=".55" stopColor="#0DB9B5" />
            <stop offset="1" stopColor="#2A6BFF" />
          </linearGradient>
        </defs>
        <path d="M6 27A21 21 0 0 1 27 6H47V47H6Z" fill="url(#dp-grad-logo)" />
        <path d="M53 6H73A21 21 0 0 1 94 27V47H53Z" fill="url(#dp-grad-logo)" />
        <path d="M6 53H47V94H27A21 21 0 0 1 6 73Z" fill="url(#dp-grad-logo)" />
        <circle cx="73.5" cy="73.5" r="15" fill="#19F0A0" />
      </svg>
      <span
        className="font-[family-name:var(--font-jakarta)] text-lg font-extrabold tracking-tight"
        style={{ color: textColor }}
      >
        DP INTECH
      </span>
    </div>
  );
}

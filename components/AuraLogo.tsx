import React from "react";

interface AuraLogoProps {
  className?: string;
}

export function AuraLogo({ className = "h-7 w-7" }: AuraLogoProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Outer delicate aura ring */}
      <circle
        cx="20"
        cy="20"
        r="18"
        stroke="#D6B2A0"
        strokeWidth="1.25"
        strokeOpacity="0.85"
      />
      {/* Subtle inner arc */}
      <path
        d="M8.5 23.5C10.2 29.3 14.7 32.5 20 32.5C25.3 32.5 29.8 29.3 31.5 23.5"
        stroke="#D6B2A0"
        strokeWidth="1"
        strokeLinecap="round"
        strokeOpacity="0.45"
      />
      {/* Stylized almond nail silhouette / editorial monogram A */}
      <path
        d="M20 7.5C15.8 11.8 14 16.8 14 21.6C14 25.4 16.7 28.2 20 28.2C23.3 28.2 26 25.4 26 21.6C26 16.8 24.2 11.8 20 7.5Z"
        fill="#FAF9F6"
        stroke="#1C1917"
        strokeWidth="1.4"
      />
      {/* Delicate French tip crescent inside */}
      <path
        d="M16.2 14.6C17.4 13.5 18.6 12.9 20 12.9C21.4 12.9 22.6 13.5 23.8 14.6"
        stroke="#D6B2A0"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      {/* Tiny 4-point star glint */}
      <path
        d="M28.5 9.5L29.1 11.1L30.7 11.7L29.1 12.3L28.5 13.9L27.9 12.3L26.3 11.7L27.9 11.1L28.5 9.5Z"
        fill="#D6B2A0"
      />
    </svg>
  );
}

import React from "react";

interface IconProps {
  className?: string;
}

export function ThirikkalCrestIcon({ className = "w-9 h-9" }: IconProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle
        cx="24"
        cy="24"
        r="21.5"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <circle
        cx="24"
        cy="24"
        r="18"
        stroke="currentColor"
        strokeWidth="0.85"
        strokeDasharray="2.5 2.5"
      />
      {/* Stylized Sri Lankan racing bull horns & head */}
      <path
        d="M12.5 16C13.5 11.5 16.5 10 18.5 12.5C19.8 14.1 21.5 15 24 15C26.5 15 28.2 14.1 29.5 12.5C31.5 10 34.5 11.5 35.5 16C34 14.5 32 15.2 30.8 17.2L29.5 21.5L26.8 26.5H21.2L18.5 21.5L17.2 17.2C16 15.2 14 14.5 12.5 16Z"
        fill="currentColor"
      />
      {/* Traditional cart wheel arc below */}
      <circle cx="24" cy="33.5" r="5" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="24" cy="33.5" r="1.3" fill="currentColor" />
      <path
        d="M24 28.5V38.5M19 33.5H29M20.5 30L27.5 37M27.5 30L20.5 37"
        stroke="currentColor"
        strokeWidth="1"
      />
    </svg>
  );
}

export function CartWheelIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="12" cy="12" r="2.2" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M12 2.5V9.8M12 14.2V21.5M2.5 12H9.8M14.2 12H21.5M5.3 5.3L10.4 10.4M13.6 13.6L18.7 18.7M18.7 5.3L13.6 10.4M10.4 13.6L5.3 18.7"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function BullHeadIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M3.5 7.5C4.2 4.5 6.8 4 8.2 6.2C9.2 7.6 10.5 8 12 8C13.5 8 14.8 7.6 15.8 6.2C17.2 4 19.8 4.5 20.5 7.5C19.2 6.8 18 7.6 17.2 9.4L16 14.5L14 19H10L8 14.5L6.8 9.4C6 7.6 4.8 6.8 3.5 7.5Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <circle cx="10" cy="12.5" r="0.9" fill="currentColor" />
      <circle cx="14" cy="12.5" r="0.9" fill="currentColor" />
      <path
        d="M10.3 16.3H13.7"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function BrassBellIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 3V5M12 5C8.5 5 6.5 7.7 6.5 11.2V15L4.5 17.5H19.5L17.5 15V11.2C17.5 7.7 15.5 5 12 5Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <path
        d="M9.8 17.5C10.1 19 10.9 20 12 20C13.1 20 13.9 19 14.2 17.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function MapPinLankaIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 21C12 21 18.5 15.2 18.5 10C18.5 6.4 15.6 3.5 12 3.5C8.4 3.5 5.5 6.4 5.5 10C5.5 15.2 12 21 12 21Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="10" r="2.4" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function CalendarScrollIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="3.5"
        y="5"
        width="17"
        height="15.5"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M3.5 9.5H20.5M8 3.2V6.5M16 3.2V6.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <rect x="7.5" y="13" width="3" height="3" rx="0.5" fill="currentColor" />
    </svg>
  );
}

export function TrackFlagIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M5.5 21V4M5.5 4.5H18.5L16 9L18.5 13.5H5.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function TradeSealIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 2.8L14.5 4.8L17.7 4.7L18.6 7.8L21.2 9.7L20.1 12.7L21.2 15.7L18.6 17.6L17.7 20.7L14.5 20.6L12 22.6L9.5 20.6L6.3 20.7L5.4 17.6L2.8 15.7L3.9 12.7L2.8 9.7L5.4 7.8L6.3 4.7L9.5 4.8L12 2.8Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M8.8 12.8L11 15L15.4 10.4"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function OrnamentalDivider({ className = "w-full" }: IconProps) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span className="h-px flex-1 bg-border-warm" />
      <svg
        viewBox="0 0 40 12"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-10 h-3 text-brass shrink-0"
      >
        <path
          d="M2 6H12M28 6H38M20 1.5L24.5 6L20 10.5L15.5 6L20 1.5Z"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <circle cx="20" cy="6" r="1.4" fill="currentColor" />
      </svg>
      <span className="h-px flex-1 bg-border-warm" />
    </div>
  );
}

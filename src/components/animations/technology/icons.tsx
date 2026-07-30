import React from "react";

// Minimal 20x20 line icons, one stroke idea per icon. Use `currentColor` so
// each card can tint its own icon via className.

const shared = {
  fill: "none" as const,
  stroke: "currentColor",
  strokeWidth: 1.4,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export const WearableIcon: React.FC = () => (
  <svg width="20" height="20" viewBox="0 0 20 20">
    <rect x="6" y="4" width="8" height="12" rx="2.5" {...shared} />
    <path d="M8 2v2M12 2v2M8 16v2M12 16v2" {...shared} />
    <path d="M8 9h2l1-2 1 4 1-2h1" {...shared} />
  </svg>
);

export const EMGIcon: React.FC = () => (
  <svg width="20" height="20" viewBox="0 0 20 20">
    <path d="M2 10h3l1.6-5 2.4 10 2-8.5 1.4 3.5h4.6" {...shared} />
  </svg>
);

export const MRIIcon: React.FC = () => (
  <svg width="20" height="20" viewBox="0 0 20 20">
    <rect x="2.5" y="6" width="15" height="9" rx="4.5" {...shared} />
    <path d="M2.5 10.5h15" {...shared} strokeWidth={1} opacity={0.6} />
    <path d="M6 6V4.5M14 6V4.5" {...shared} />
  </svg>
);

export const ClinicalNotesIcon: React.FC = () => (
  <svg width="20" height="20" viewBox="0 0 20 20">
    <path d="M5 2.5h7l3 3V17a.5.5 0 0 1-.5.5h-9A.5.5 0 0 1 5 17V2.5Z" {...shared} />
    <path d="M12 2.5V5.5h3" {...shared} />
    <path d="M7.5 9.5h5M7.5 12h5M7.5 14.5h3" {...shared} />
  </svg>
);

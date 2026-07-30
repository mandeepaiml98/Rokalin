"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

// ============================================================================
// ConnectorField
// ----------------------------------------------------------------------------
// Desktop-only overlay that draws the "Inputs -> AI Engine -> Clinical
// Intelligence" flow as soft curved lines. Coordinates are authored against
// the exact fixed-width grid used in Technology.tsx (1148 x 440), then the
// SVG is stretched to fill its container with preserveAspectRatio="none" so
// small height differences from real copy never cause misalignment.
// ============================================================================

const CARD_Y = [82, 174, 266, 358];
const CARD_RIGHT_X = 300;
const CORE_LEFT_X = 364;
const CORE_RIGHT_X = 664;
const CORE_Y = 220;
const PANEL_LEFT_X = 728;

interface ConnectorFieldProps {
  activeIndex: number;
}

const ConnectorField: React.FC<ConnectorFieldProps> = ({ activeIndex }) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <svg
      viewBox="0 0 1148 440"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden
    >
      <defs>
        <linearGradient id="connector-fade" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#94A3B8" stopOpacity="0" />
          <stop offset="15%" stopColor="#94A3B8" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#18C3A4" stopOpacity="0.7" />
        </linearGradient>
        <linearGradient id="connector-fade-out" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#18C3A4" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#94A3B8" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Card -> Core */}
      {CARD_Y.map((y, i) => {
        const midX = (CARD_RIGHT_X + CORE_LEFT_X) / 2;
        const d = `M ${CARD_RIGHT_X} ${y} C ${midX} ${y}, ${midX} ${CORE_Y}, ${CORE_LEFT_X} ${CORE_Y}`;
        const active = i === activeIndex;
        return (
          <motion.path
            key={i}
            d={d}
            fill="none"
            stroke="url(#connector-fade)"
            strokeWidth={active ? 1.6 : 1}
            strokeDasharray="4 5"
            initial={false}
            animate={
              prefersReducedMotion
                ? undefined
                : { strokeDashoffset: [0, -18] }
            }
            transition={{ duration: 1.4, repeat: Infinity, ease: "linear" }}
            opacity={active ? 1 : 0.45}
            style={{ transition: "opacity 0.5s ease" }}
          />
        );
      })}

      {/* Core -> Panel */}
      <motion.path
        d={`M ${CORE_RIGHT_X} ${CORE_Y} C ${
          (CORE_RIGHT_X + PANEL_LEFT_X) / 2
        } ${CORE_Y}, ${(CORE_RIGHT_X + PANEL_LEFT_X) / 2} ${CORE_Y}, ${PANEL_LEFT_X} ${CORE_Y}`}
        fill="none"
        stroke="url(#connector-fade-out)"
        strokeWidth={1.6}
        strokeDasharray="4 5"
        animate={prefersReducedMotion ? undefined : { strokeDashoffset: [0, -18] }}
        transition={{ duration: 1.4, repeat: Infinity, ease: "linear" }}
      />
    </svg>
  );
};

export default ConnectorField;

"use client";

import React, { useCallback, useRef } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";

// ============================================================================
// AIFusionCore
// ----------------------------------------------------------------------------
// The signature visual of the "Signals to Clinical Intelligence" section.
// A calm, glass AI core sits inside two slow concentric rings. Four nodes —
// one per clinical modality — ride the outer ring; whichever one is "active"
// brightens, and a soft pulse breathes out from the core in sync. The whole
// piece reacts a few degrees to the pointer for a quiet sense of depth.
//
// Deliberately restrained: one glow, one pulse, one rotation speed. Nothing
// loops fast, nothing fights for attention.
// ============================================================================

export type FusionNode = {
  id: string;
  label: string;
  angle: number; // degrees, 0 = right, clockwise
};

interface AIFusionCoreProps {
  nodes: FusionNode[];
  activeIndex: number;
  size?: number;
}

const NAVY = "#141B3C";
const NAVY_SOFT = "#1F2A5A";
const TEAL = "#18C3A4";
const LINE = "#D8DEE9";

const AIFusionCore: React.FC<AIFusionCoreProps> = ({
  nodes,
  activeIndex,
  size = 360,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const wrapRef = useRef<HTMLDivElement>(null);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const springX = useSpring(mx, { stiffness: 90, damping: 16 });
  const springY = useSpring(my, { stiffness: 90, damping: 16 });

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (prefersReducedMotion || !wrapRef.current) return;
      const rect = wrapRef.current.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      mx.set(px * 14);
      my.set(py * 14);
    },
    [prefersReducedMotion, mx, my]
  );

  const handleMouseLeave = useCallback(() => {
    mx.set(0);
    my.set(0);
  }, [mx, my]);

  const cx = size / 2;
  const cy = size / 2;
  const outerR = size * 0.42;
  const innerR = size * 0.3;
  const coreR = size * 0.19;

  return (
    <div
      ref={wrapRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative shrink-0"
      style={{ width: size, height: size }}
    >
      {/* Ambient glow, drifts gently with the pointer */}
      <motion.div
        aria-hidden
        className="absolute inset-0 rounded-full"
        style={{
          background: `radial-gradient(circle, ${TEAL}26 0%, transparent 68%)`,
          filter: "blur(28px)",
          x: springX,
          y: springY,
        }}
        animate={
          prefersReducedMotion
            ? undefined
            : { opacity: [0.55, 0.85, 0.55], scale: [1, 1.05, 1] }
        }
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.svg
        viewBox={`0 0 ${size} ${size}`}
        className="relative h-full w-full"
        style={{ x: springX, y: springY }}
        role="img"
        aria-label="Clinical signals fusing into the Rokalin AI Engine"
      >
        <defs>
          <radialGradient id="fusion-core-glass" cx="35%" cy="30%" r="75%">
            <stop offset="0%" stopColor="#3A4A80" stopOpacity="0.9" />
            <stop offset="55%" stopColor={NAVY_SOFT} stopOpacity="0.97" />
            <stop offset="100%" stopColor={NAVY} stopOpacity="1" />
          </radialGradient>
          <radialGradient id="fusion-core-highlight" cx="32%" cy="26%" r="40%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </radialGradient>
          <filter id="fusion-node-glow" x="-150%" y="-150%" width="400%" height="400%">
            <feGaussianBlur stdDeviation="3.2" />
          </filter>
        </defs>

        {/* Outer neural ring */}
        <motion.circle
          cx={cx}
          cy={cy}
          r={outerR}
          fill="none"
          stroke={LINE}
          strokeWidth={1}
          strokeDasharray="1 7"
          strokeLinecap="round"
          animate={prefersReducedMotion ? undefined : { rotate: 360 }}
          transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: `${cx}px ${cy}px` }}
        />

        {/* Inner ring, counter-rotating */}
        <motion.circle
          cx={cx}
          cy={cy}
          r={innerR}
          fill="none"
          stroke={LINE}
          strokeWidth={1}
          strokeOpacity={0.7}
          animate={prefersReducedMotion ? undefined : { rotate: -360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: `${cx}px ${cy}px` }}
        />

        {/* Breathing halo behind the core */}
        <motion.circle
          cx={cx}
          cy={cy}
          r={coreR + 6}
          fill={TEAL}
          opacity={0.12}
          animate={
            prefersReducedMotion
              ? undefined
              : { r: [coreR + 4, coreR + 14, coreR + 4], opacity: [0.1, 0.2, 0.1] }
          }
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Pulse ring, keyed to the active signal */}
        <motion.circle
          key={activeIndex}
          cx={cx}
          cy={cy}
          r={coreR}
          fill="none"
          stroke={TEAL}
          strokeWidth={1.2}
          initial={{ opacity: 0.5, scale: 1 }}
          animate={
            prefersReducedMotion
              ? { opacity: 0 }
              : { opacity: 0, scale: 1.9 }
          }
          transition={{ duration: 1.6, ease: "easeOut" }}
          style={{ transformOrigin: `${cx}px ${cy}px` }}
        />

        {/* Glass core */}
        <circle cx={cx} cy={cy} r={coreR} fill="url(#fusion-core-glass)" />
        <circle
          cx={cx}
          cy={cy}
          r={coreR}
          fill="none"
          stroke="#FFFFFF"
          strokeOpacity={0.14}
          strokeWidth={1}
        />
        <circle cx={cx} cy={cy} r={coreR} fill="url(#fusion-core-highlight)" />

        {/* Core label */}
        <text
          x={cx}
          y={cy - 6}
          textAnchor="middle"
          fill="#FFFFFF"
          opacity={0.55}
          style={{
            fontSize: 9,
            fontWeight: 600,
            letterSpacing: "0.32em",
            textTransform: "uppercase",
          }}
        >
          Rokalin
        </text>
        <text
          x={cx}
          y={cy + 15}
          textAnchor="middle"
          fill="#FFFFFF"
          style={{ fontSize: 15, fontWeight: 600 }}
        >
          Clinical AI
        </text>

        {/* Orbit nodes */}
        {nodes.map((node, i) => {
          const rad = (node.angle * Math.PI) / 180;
          const nx = cx + outerR * Math.cos(rad);
          const ny = cy + outerR * Math.sin(rad);
          const isActive = i === activeIndex;

          return (
            <g key={node.id}>
              <circle
                cx={nx}
                cy={ny}
                r={isActive ? 9 : 6}
                fill={isActive ? TEAL : "#FFFFFF"}
                stroke={isActive ? TEAL : LINE}
                strokeWidth={1}
                filter={isActive ? "url(#fusion-node-glow)" : undefined}
                opacity={isActive ? 0.9 : 1}
                style={{ transition: "r 0.5s ease, opacity 0.5s ease" }}
              />
              <circle
                cx={nx}
                cy={ny}
                r={isActive ? 4 : 2.6}
                fill={isActive ? "#FFFFFF" : "#94A3B8"}
                style={{ transition: "r 0.5s ease" }}
              />
            </g>
          );
        })}
      </motion.svg>
    </div>
  );
};

export default AIFusionCore;

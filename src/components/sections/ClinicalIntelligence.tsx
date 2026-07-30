"use client";

import React, { useEffect, useRef } from 'react';
import { motion, useMotionValue, animate, useReducedMotion } from 'framer-motion';
import Container from '../ui/Container';

// --- Simple Particle sub-component for the convergence animation ---
interface MiniParticleProps {
  pathD: string;
  delay: number;
  duration: number;
}

const MiniParticle: React.FC<MiniParticleProps> = ({ pathD, delay, duration }) => {
  const pathRef = useRef<SVGPathElement>(null);
  const circleRef = useRef<SVGCircleElement>(null);
  const progress = useMotionValue(0);

  useEffect(() => {
    const pathEl = pathRef.current;
    const circleEl = circleRef.current;
    if (!pathEl || !circleEl) return;

    const length = pathEl.getTotalLength();
    const placeAt = (t: number) => {
      const point = pathEl.getPointAtLength(t * length);
      circleEl.setAttribute('cx', String(point.x));
      circleEl.setAttribute('cy', String(point.y));
    };

    placeAt(0);

    const controls = animate(progress, 1, {
      duration,
      delay,
      repeat: Infinity,
      ease: 'easeInOut',
      onUpdate: placeAt,
    });

    return () => controls.stop();
  }, [pathD, duration, delay, progress]);

  return (
    <>
      <path ref={pathRef} d={pathD} fill="none" stroke="none" />
      <motion.circle
        ref={circleRef}
        r={2}
        fill="#18C3A4" // Brand teal
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.8, 0.8, 0] }}
        transition={{
          duration,
          delay,
          repeat: Infinity,
          times: [0, 0.15, 0.85, 1],
          ease: 'easeInOut',
        }}
      />
    </>
  );
};

export default function ClinicalIntelligence() {
  const prefersReducedMotion = useReducedMotion();

  // SVG Curved Paths representing incoming clinical signals converging into the core
  const paths = [
    'M 40,70 C 120,70 160,115 240,135', // Motor signals path
    'M 40,145 C 120,145 160,145 240,145', // Muscle activation path
    'M 40,220 C 120,220 160,175 240,155', // Cognitive function path
  ];

  return (
    <section className="bg-[#EEF1F6] py-32 overflow-hidden">
      <Container>
        <div className="grid items-center gap-16 lg:grid-cols-12">
          
          {/* Left Column: Descriptive Clinical Text */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#3E6B63]">
              Clinical Intelligence
            </p>
            <h2 className="mt-6 text-4xl font-semibold leading-tight text-slate-950 md:text-5xl">
              Multimodal convergence.
              <br />
              Unified understanding.
            </h2>
            <p className="mt-8 text-base leading-8 text-slate-600">
              Separate neurological observations rarely speak the same language.
              Rokalin's clinical intelligence foundation integrates motor
              symptoms, muscle activation and cognitive function into one
              unified representational format.
            </p>
            <p className="mt-4 text-base leading-8 text-slate-600">
              This convergence supports clinician workflow efficiency and builds
              clinical confidence without exposing proprietary scoring frameworks or
              backend details.
            </p>
          </div>

          {/* Right Column: Premium SVG Convergence Animation */}
          <div className="lg:col-span-7 flex items-center justify-center">
            <div className="relative w-full max-w-lg aspect-[400/280] border border-slate-200/60 bg-white/50 backdrop-blur-sm rounded-2xl p-6 shadow-sm flex items-center justify-center">
              
              <svg viewBox="0 0 400 280" className="w-full h-full pointer-events-none" aria-hidden>
                {/* Connector lines (faded underlays) */}
                {paths.map((d, i) => (
                  <path
                    key={i}
                    d={d}
                    fill="none"
                    stroke="#E2E8F0"
                    strokeWidth={1}
                    strokeDasharray="3 3"
                  />
                ))}

                {/* Left Signal Node Circles */}
                <g>
                  {/* Motor Node */}
                  <circle cx={40} cy={70} r={4} fill="#18C3A4" />
                  <text x={52} y={73} fill="#64748B" style={{ fontFamily: 'sans-serif', fontSize: 9, fontWeight: 500, letterSpacing: '0.05em' }}>MOTOR</text>

                  {/* Muscle Activation Node */}
                  <circle cx={40} cy={145} r={4} fill="#18C3A4" />
                  <text x={52} y={148} fill="#64748B" style={{ fontFamily: 'sans-serif', fontSize: 9, fontWeight: 500, letterSpacing: '0.05em' }}>MUSCLE ACTIVATION</text>

                  {/* Cognitive Function Node */}
                  <circle cx={40} cy={220} r={4} fill="#18C3A4" />
                  <text x={52} y={223} fill="#64748B" style={{ fontFamily: 'sans-serif', fontSize: 9, fontWeight: 500, letterSpacing: '0.05em' }}>COGNITIVE</text>
                </g>

                {/* Flowing Active Particles */}
                {!prefersReducedMotion && (
                  <>

                    <MiniParticle pathD={paths[0]} delay={0.4} duration={2.0} />
                    <MiniParticle pathD={paths[0]} delay={1.4} duration={2.0} />

                    <MiniParticle pathD={paths[1]} delay={0.8} duration={2.4} />
                    <MiniParticle pathD={paths[1]} delay={2.0} duration={2.4} />

                    <MiniParticle pathD={paths[2]} delay={0.2} duration={2.1} />
                    <MiniParticle pathD={paths[2]} delay={1.2} duration={2.1} />
                  </>
                )}

                {/* Central Volumetric Clinical Intelligence Sphere (Right Side) */}
                <g>
                  {/* Soft radial glow behind the sphere */}
                  {!prefersReducedMotion && (
                    <motion.circle
                      cx={300}
                      cy={145}
                      r={40}
                      fill="url(#sphere-glow)"
                      animate={{ r: [38, 45, 38], opacity: [0.3, 0.5, 0.3] }}
                      transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                    />
                  )}
                  
                  {/* Radial Gradient Defs */}
                  <defs>
                    <radialGradient id="sphere-glow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#18C3A4" stopOpacity="0.6" />
                      <stop offset="100%" stopColor="#18C3A4" stopOpacity="0" />
                    </radialGradient>
                    <radialGradient id="glass-sphere" cx="30%" cy="30%" r="70%">
                      <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.4" />
                      <stop offset="50%" stopColor="#EFF6FF" stopOpacity="0.1" />
                      <stop offset="100%" stopColor="#18C3A4" stopOpacity="0.25" />
                    </radialGradient>
                  </defs>

                  {/* Translucent glass sphere */}
                  <circle
                    cx={300}
                    cy={145}
                    r={32}
                    fill="url(#glass-sphere)"
                    stroke="#18C3A4"
                    strokeWidth={1}
                    strokeOpacity={0.3}
                  />

                  {/* Inner breathing pulse */}
                  <motion.circle
                    cx={300}
                    cy={145}
                    r={18}
                    fill="#18C3A4"
                    opacity={0.15}
                    animate={prefersReducedMotion ? {} : { scale: [1, 1.15, 1], opacity: [0.15, 0.25, 0.15] }}
                    transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                  />

                  {/* Label */}
                  <text
                    x={300}
                    y={196}
                    textAnchor="middle"
                    fill="#475569"
                    style={{ fontFamily: 'sans-serif', fontSize: 9, fontWeight: 600, letterSpacing: '0.15em' }}
                  >
                    UNIFIED INDEX
                  </text>
                </g>
              </svg>

            </div>
          </div>

        </div>
      </Container>
    </section>
  );
}

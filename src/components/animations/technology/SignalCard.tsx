"use client";

import React from "react";
import { motion } from "framer-motion";

interface SignalCardProps {
  icon: React.ReactNode;
  label: string;
  caption: string;
  active: boolean;
  index: number;
}

const SignalCard: React.FC<SignalCardProps> = ({
  icon,
  label,
  caption,
  active,
  index,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -18 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className={`group relative flex items-center gap-4 rounded-2xl border px-5 py-4 backdrop-blur-xl transition-all duration-500 ${
        active
          ? "border-blue-200 bg-white/90 shadow-[0_18px_45px_rgba(20,27,60,0.10)]"
          : "border-slate-200/70 bg-white/60 shadow-[0_10px_30px_rgba(20,27,60,0.05)] hover:border-slate-300 hover:bg-white/80"
      }`}
    >
      {/* Icon chip */}
      <div
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors duration-500 ${
          active
            ? "bg-blue-600 text-white"
            : "bg-slate-100 text-slate-500 group-hover:text-slate-700"
        }`}
      >
        {icon}
      </div>

      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <span className="truncate text-[15px] font-semibold text-slate-900">
            {label}
          </span>

          {/* Live indicator */}
          <span className="relative flex h-1.5 w-1.5 shrink-0">
            <span
              className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-60 ${
                active ? "bg-blue-500" : "bg-emerald-400"
              }`}
              style={{ animationDuration: "2.2s" }}
            />
            <span
              className={`relative inline-flex h-1.5 w-1.5 rounded-full ${
                active ? "bg-blue-500" : "bg-emerald-400"
              }`}
            />
          </span>
        </div>

        <p className="truncate text-[13px] text-slate-500">{caption}</p>
      </div>
    </motion.div>
  );
};

export default SignalCard;

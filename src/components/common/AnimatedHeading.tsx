"use client";

import { motion } from "framer-motion";

type Props = {
  children: React.ReactNode;
  className?: string;
};

export default function AnimatedHeading({
  children,
  className = "",
}: Props) {
  return (
    <motion.h2
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className={`font-semibold tracking-tight ${className}`}
    >
      {children}
    </motion.h2>
  );
}
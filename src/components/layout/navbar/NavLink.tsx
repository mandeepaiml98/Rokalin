"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import Dropdown from "./Dropdown";

type NavItem = {
  title: string;
  href: string;
  description: string;
  links: {
    label: string;
    href: string;
  }[];
};

export default function NavLink({
  item,
}: {
  item: NavItem;
}) {
  const [open, setOpen] = useState(false);
  const hasDropdown = item.links && item.links.length > 0;

  if (!hasDropdown) {
    return (
      <div className="relative">
        <Link
          href={item.href}
          className="group flex items-center gap-1 text-sm font-medium text-slate-700 transition hover:text-slate-950"
        >
          {item.title}
        </Link>
      </div>
    );
  }

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <Link
        href={item.href}
        className="group flex items-center gap-1 text-sm font-medium text-slate-700 transition hover:text-slate-950"
      >
        {item.title}

        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.25 }}
        >
          <ChevronDown
            size={16}
            className="text-slate-500"
          />
        </motion.div>
      </Link>

      <AnimatePresence>
        {open && <Dropdown item={item} />}
      </AnimatePresence>
    </div>
  );
}
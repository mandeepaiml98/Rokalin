"use client";

import { motion } from "framer-motion";
import DropdownPanel from "./DropdownPanel";

type NavItem = {
  title: string;
  href: string;
  description: string;
  links: {
    label: string;
    href: string;
  }[];
};

export default function Dropdown({
  item,
}: {
  item: NavItem;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 12 }}
      transition={{ duration: 0.22 }}
      className="absolute left-1/2 top-10 z-50 -translate-x-1/2 pt-4"
    >
      <DropdownPanel item={item} />
    </motion.div>
  );
}
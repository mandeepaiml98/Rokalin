"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronDown, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import Button from "../../ui/Button";

type NavItem = {
  title: string;
  href: string;
  description: string;
  links: {
    label: string;
    href: string;
  }[];
};

export default function MobileMenu({
  open,
  onClose,
  items,
}: {
  open: boolean;
  onClose: () => void;
  items: NavItem[];
}) {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-40 bg-white lg:hidden"
        >
          <div className="flex h-20 items-center justify-between px-6">
            <Link href="/" onClick={onClose} className="flex items-center gap-3">
              <Image
                src="/rokalin-logo.png"
                alt="Rokalin"
                width={450}
                height={362}
                className="h-7 w-auto shrink-0"
              />
              <span className="text-xl font-semibold tracking-tight text-slate-950">
                Rokalin
              </span>
            </Link>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-700"
            >
              <X size={18} />
            </button>
          </div>

          <div className="h-[calc(100%-5rem)] overflow-y-auto px-6 pb-10">
            <nav className="flex flex-col divide-y divide-slate-100">
              {items.map((item) => {
                const hasDropdown = item.links && item.links.length > 0;
                const isOpen = expanded === item.title;

                return (
                  <div key={item.title} className="py-2">
                    <div className="flex items-center justify-between py-3">
                      <Link
                        href={item.href}
                        onClick={onClose}
                        className="text-lg font-semibold text-slate-900"
                      >
                        {item.title}
                      </Link>

                      {hasDropdown && (
                        <button
                          type="button"
                          onClick={() => setExpanded(isOpen ? null : item.title)}
                          aria-expanded={isOpen}
                          aria-label={`Toggle ${item.title} submenu`}
                          className="flex h-9 w-9 items-center justify-center rounded-full text-slate-400 transition hover:bg-slate-50"
                        >
                          <motion.span
                            animate={{ rotate: isOpen ? 180 : 0 }}
                            transition={{ duration: 0.25 }}
                          >
                            <ChevronDown size={20} />
                          </motion.span>
                        </button>
                      )}
                    </div>

                    {hasDropdown && (
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="overflow-hidden"
                          >
                            <div className="flex flex-col gap-1 pb-4 pl-1">
                              {item.links.map((link) => (
                                <Link
                                  key={link.label}
                                  href={link.href}
                                  onClick={onClose}
                                  className="rounded-xl px-3 py-2.5 text-slate-600 transition hover:bg-slate-50 hover:text-slate-900"
                                >
                                  {link.label}
                                </Link>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    )}
                  </div>
                );
              })}
            </nav>

            <div className="mt-8 flex flex-col gap-3">
              <Button href="/contact" onClick={onClose} className="w-full">
                Contact Us
              </Button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

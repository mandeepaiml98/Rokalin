"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Menu } from "lucide-react";

import Container from "../ui/Container";
import NavLink from "./navbar/NavLink";
import MobileMenu from "./navbar/MobileMenu";
import Button from "../ui/Button";

import { navigation } from "@/data/navigation";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", onScroll);

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <Container>
        <motion.nav
          animate={{
            y: scrolled ? 8 : 20,
            scale: scrolled ? 0.98 : 1,
          }}
          transition={{
            duration: 0.3,
          }}
          className={`flex h-16 items-center justify-between rounded-2xl border px-4 transition-all duration-300 sm:px-6 ${
            scrolled
              ? "border-slate-200 bg-white/90 shadow-xl backdrop-blur-xl"
              : "border-slate-200/60 bg-white/70 backdrop-blur-md"
          }`}
        >
          {/* Logo */}

          <Link
            href="/"
            className="group flex items-center gap-3"
          >
            <Image
              src="/rokalin-logo.png"
              alt="Rokalin"
              width={450}
              height={362}
              priority
              className="h-8 w-auto shrink-0 transition-transform duration-300 ease-out group-hover:scale-105"
            />

            <span className="text-xl font-semibold tracking-tight text-slate-950">
              Rokalin
            </span>
          </Link>

          {/* Navigation (desktop) */}

          <div className="hidden items-center gap-8 lg:flex">
            {navigation.map((item) => (
              <NavLink key={item.title} item={item} />
            ))}
          </div>

          {/* CTA (desktop) */}

          <div className="hidden lg:block">
            <Button href="/contact">
              Contact Us
            </Button>
          </div>

          {/* CTA & Menu trigger (mobile / tablet) */}
          
          <div className="flex items-center gap-2.5 lg:hidden">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full bg-slate-900 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white hover:bg-[#3E6B63] transition-all duration-300 shadow-sm"
            >
              Contact Us
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors"
            >
              <Menu size={15} />
            </button>
          </div>
        </motion.nav>
      </Container>

      <MobileMenu
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        items={navigation}
      />
    </header>
  );
}

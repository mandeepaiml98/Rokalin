"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

type NavItem = {
  title: string;
  href: string;
  description: string;
  links: {
    label: string;
    href: string;
  }[];
};

export default function DropdownPanel({
  item,
}: {
  item: NavItem;
}) {
  return (
    <div className="w-[min(680px,calc(100vw-3rem))] overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_30px_80px_rgba(15,23,42,0.10)]">
      <div className="grid grid-cols-[220px_1fr] sm:grid-cols-[260px_1fr]">
        {/* LEFT */}

        <div className="border-r border-slate-100 bg-slate-50 p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#3E6B63]">
            {item.title}
          </p>

          <h3 className="mt-4 text-2xl font-semibold text-slate-950">
            {item.title}
          </h3>

          <p className="mt-5 leading-7 text-slate-600">
            {item.description}
          </p>
        </div>

        {/* RIGHT */}

        <div className="p-6">
          {item.links.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="group flex w-full items-center justify-between rounded-2xl px-5 py-4 transition-all duration-300 hover:bg-slate-50"
            >
              <span className="font-medium text-slate-800">
                {link.label}
              </span>

              <ArrowRight
                size={18}
                className="translate-x-0 opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100"
              />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
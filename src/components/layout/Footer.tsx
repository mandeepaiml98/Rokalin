import Link from "next/link";
import Image from "next/image";
import Container from "../ui/Container";

const columns = [
  {
    title: "Solutions",
    links: [
      { label: "KINSA", href: "/solutions/kinsa" },
      { label: "TRACE", href: "/solutions/trace" },
      { label: "MATRiX-KG", href: "/solutions/matrix-kg" },
      { label: "CareNavigator", href: "/solutions/care-navigator" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Mission", href: "/company#mission" },
      { label: "Team", href: "/team" },
    ],
  },
  {
    title: "Get in touch",
    links: [
      { label: "Contact", href: "/contact" },
      { label: "richard@rokalin.com", href: "mailto:richard@rokalin.com" },
    ],
  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-white">
      <Container>
        <div className="grid gap-12 py-16 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="flex items-center gap-3">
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

            <p className="mt-4 max-w-xs leading-6 text-slate-500">
              Regulatory-first provenance AI for pharma, public sector and
              the NHS, built for the people who have to explain every
              output.
            </p>
          </div>

          {columns.map((column) => (
            <div key={column.title}>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">
                {column.title}
              </p>

              <ul className="mt-5 flex flex-col gap-3 text-sm">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-slate-600 transition hover:text-slate-950"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-slate-100 py-8 text-sm text-slate-400">
          <p>
            Rokalin Technologies — London, UK —{" "}
            <a
              href="mailto:richard@rokalin.com"
              className="text-slate-600 transition hover:text-slate-950"
            >
              richard@rokalin.com
            </a>{" "}
            — rokalin.com
          </p>
          <p className="mt-2">
            Our aim is straightforward: AI that earns its place in the rooms
            where the stakes are highest.
          </p>
        </div>

        <div className="flex flex-col gap-4 border-t border-slate-100 py-8 text-sm text-slate-400 md:flex-row md:items-center md:justify-between">
          <p>&copy; {year} Rokalin. All rights reserved.</p>
          <p>Investigational technology. Not yet cleared for clinical diagnostic use.</p>
        </div>
      </Container>
    </footer>
  );
}

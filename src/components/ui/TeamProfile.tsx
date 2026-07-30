"use client";

import Image from "next/image";

type Props = {
  image: string;
  name: string;
  role: string;
  intro: string;
  highlights: string[];
  credentials: string[];
  reverse?: boolean;
};

export default function TeamProfile({
  image,
  name,
  role,
  intro,
  highlights,
  credentials,
  reverse = false,
}: Props) {
  return (
    <section className="py-28">
      <div
        className={`mx-auto flex max-w-7xl flex-col items-center gap-20 px-6 lg:flex-row ${
          reverse ? "lg:flex-row-reverse" : ""
        }`}
      >
        <Image
          src={image}
          alt={name}
          width={420}
          height={520}
          className="rounded-[36px] object-cover shadow-2xl"
        />

        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#3E6B63]">
            {role}
          </p>

          <h2 className="mt-5 text-5xl font-semibold">
            {name}
          </h2>

          <p className="mt-8 text-xl leading-9 text-slate-600">
            {intro}
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            {highlights.map((item) => (
              <span
                key={item}
                className="rounded-full border border-slate-200 px-5 py-2 text-sm font-medium"
              >
                {item}
              </span>
            ))}
          </div>

          <div className="mt-10">
            <p className="text-xs uppercase tracking-[0.25em] text-slate-400">
              Credentials
            </p>

            <div className="mt-4 flex flex-wrap gap-3">
              {credentials.map((item) => (
                <span
                  key={item}
                  className="rounded-full bg-slate-100 px-4 py-2"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
import PageHero from "@/components/ui/PageHero";
import ContactForm from "./ContactForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Whether you're a clinician, researcher or healthcare institution, we'd love to hear from you.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's build the future of neurological care together."
        description="Rokalin builds AI for the settings where trust matters most. If you work in pharma, a public body, the NHS, a local authority or academia and want AI you can explain to the people it affects, we'd like to hear from you."
      />

      <section className="py-32">
        <div className="mx-auto max-w-3xl px-6">
          <ContactForm />

          <p className="mt-8 text-center text-slate-500">
            Prefer email? Reach us directly at{" "}
            <a
              href="mailto:richard@rokalin.com"
              className="font-medium text-[#3E6B63]"
            >
              richard@rokalin.com
            </a>
            .
          </p>

          <div className="mt-12 border-t border-slate-100 pt-8 text-center">
            <p className="text-slate-500">
              Rokalin Technologies — London, UK —{" "}
              <a
                href="mailto:richard@rokalin.com"
                className="font-medium text-[#3E6B63]"
              >
                richard@rokalin.com
              </a>{" "}
              — rokalin.com
            </p>

            <p className="mt-3 text-slate-500">
              Our aim is straightforward: AI that earns its place in the
              rooms where the stakes are highest.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/meta";
import { Reveal } from "@/components/Reveal";
import { CtaBand, PageHero, Section } from "@/components/sections";
import { BODY } from "@/lib/ui";

const description =
  "Atyantra advises organisations on designing, running and fixing commercial networks.";

export const metadata: Metadata = pageMetadata({ title: "Network consulting", description, path: "/services" });

// PLACEHOLDER: founder to confirm scope. These are the areas the brief lists
// as candidates; remove any that are not offered.
const areas = ["Network design", "Network reviews", "Troubleshooting", "Migrations"];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        label="Services"
        title="Network consulting for commercial networks."
        lede="Atyantra advises organisations on designing, running and fixing business networks."
        primary={{ label: "Talk to us", href: "/contact?topic=consulting" }}
      />

      <Section id="areas" label="What we help with" title="Where we can help.">
        <Reveal delay={150}>
          <ul className="flex max-w-4xl flex-wrap gap-3">
            {areas.map((a) => (
              <li
                key={a}
                className={`rounded-full border border-ink/20 bg-white/55 px-4 py-2 text-ink backdrop-blur-md ${BODY}`}
              >
                {a}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={250} className="max-w-[62ch]">
          <p className={`text-ink/75 ${BODY}`}>
            Every engagement starts with a conversation about your network and what you need. Tell
            us a little about it and we will reply.
          </p>
        </Reveal>
      </Section>

      <CtaBand
        title="Tell us about your network."
        primary={{ label: "Talk to us", href: "/contact?topic=consulting" }}
      />
    </>
  );
}

import type { Metadata } from "next";
import { pageMetadata } from "@/lib/meta";
import { NetworkDiagram } from "@/components/NetworkDiagram";
import { Columns, CtaBand, NumberedList, PageHero, Section } from "@/components/sections";

const description =
  "Atyantra advises organisations on designing, running and fixing commercial networks.";

export const metadata: Metadata = pageMetadata({ title: "Network consulting", description, path: "/services" });

// PLACEHOLDER: founder to confirm scope. These are the areas the brief lists
// as candidates; remove any that are not offered and check each line.
const areas = [
  {
    title: "Network design",
    body: "Plan a new office, site or upgrade so the network fits how the business works.",
  },
  {
    title: "Network reviews",
    body: "A second look at a network you already run: what is fragile, what is missing, what to fix first.",
  },
  {
    title: "Troubleshooting",
    body: "Help with faults your team has not been able to pin down.",
  },
  {
    title: "Migrations",
    body: "Move to new equipment, providers or sites with a plan for each step.",
  },
];

const start = [
  {
    title: "Tell us about your network",
    body: "Pick consulting on the contact page, add a line about what you need, and leave your email.",
  },
  {
    title: "We talk it through",
    body: "We reply and set up a conversation about your network and what you need from it.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        label="Services"
        title="Network consulting for commercial networks"
        lede="Atyantra advises organisations on designing, running and fixing their networks, from a single office to many sites."
        primary={{ label: "Talk to us", href: "/contact?topic=consulting" }}
        secondary={{ label: "See jNI", href: "/jni" }}
        visual={
          <div className="lit flex aspect-[4/3] w-full items-center justify-center rounded-[20px] p-6 md:p-10">
            <NetworkDiagram />
          </div>
        }
      />

      <Section id="areas" label="What we help with" tone="white" title="Where we can help">
        <Columns items={areas} cols={4} />
      </Section>

      <Section id="start" label="How it starts" title="Every engagement starts with a conversation">
        <NumberedList items={start} />
      </Section>

      <CtaBand
        title="Tell us about your network"
        lede="A few clicks and your email. We will write back."
        primary={{ label: "Talk to us", href: "/contact?topic=consulting" }}
      />
    </>
  );
}

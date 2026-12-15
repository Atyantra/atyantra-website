import type { Metadata } from "next";
import { pageMetadata } from "@/lib/meta";
import { Reveal } from "@/components/Reveal";
import { CtaBand, NumberedList, PageHero, Section, StatusNote } from "@/components/sections";
import { BODY } from "@/lib/ui";

const description =
  "jNI for enterprise: root cause across multi-site networks, with evidence your engineers can check. Read-only, outbound-only, every step audited. Pilots planned for 2027.";

export const metadata: Metadata = pageMetadata({ title: "jNI for enterprise", description, path: "/jni/enterprise" });

const how = [
  {
    title: "A collector inside your network",
    body: "A Linux collector, run as a container or virtual machine, gathers read-only facts from your devices.",
  },
  {
    title: "The platform runs the investigation",
    body: "Started from the web portal or from a ticket. Fixed rules decide what is allowed; the AI picks the next check and writes the explanation.",
  },
  {
    title: "Findings your engineers can check",
    body: "Results arrive in the web portal, each labelled fact, inference, unknown or conflict, with its source and age. Links to ticket tools are planned.",
  },
];

const controls = [
  "Read-only device accounts",
  "Outbound-only, signed connection",
  "Each customer separated at the database level",
  "An audit record of every step",
];

export default function EnterprisePage() {
  return (
    <>
      <PageHero
        label="jNI · Enterprise"
        title="Root cause across multi-site networks, with evidence your engineers can check."
        lede="For network operations and engineering teams. jNI collects read-only facts, runs the investigation and shows its working."
        primary={{ label: "Talk to us about a pilot", href: "/contact?topic=pilot" }}
      >
        <Reveal delay={500} className="mt-8">
          <StatusNote>Design complete · Pilots planned for 2027</StatusNote>
        </Reveal>
      </PageHero>

      <Section id="how" label="How it works" title="Collector, platform, portal.">
        <NumberedList items={how} />
      </Section>

      <Section
        id="focus"
        label="Focus"
        title="Routing and BGP first."
        lede="The enterprise path starts with routing and BGP. Wireless and access follow."
      />

      <Section id="controls" label="Controls" title="Built for teams that have to sign off.">
        <Reveal delay={150}>
          <ul className="grid max-w-4xl gap-3 sm:grid-cols-2">
            {controls.map((c) => (
              <li
                key={c}
                className={`rounded-xl border border-ink/15 bg-white/55 px-5 py-4 text-ink backdrop-blur-md ${BODY}`}
              >
                {c}
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>

      <CtaBand
        title="Run a pilot with us."
        lede="A pilot is a short trial of jNI on your network, run with your network team, with success criteria agreed in writing first."
        primary={{ label: "Talk to us about a pilot", href: "/contact?topic=pilot" }}
      />
    </>
  );
}

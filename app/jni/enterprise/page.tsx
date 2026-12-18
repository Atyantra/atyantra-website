import type { Metadata } from "next";
import { pageMetadata } from "@/lib/meta";
import { Reveal } from "@/components/Reveal";
import { NetworkDiagram } from "@/components/NetworkDiagram";
import { Columns, CtaBand, NumberedList, PageHero, Section, StatusNote } from "@/components/sections";
import { Check } from "lucide-react";
import { H3, TILE } from "@/lib/ui";

const description =
  "jNI for enterprise: root cause across multi-site networks, with evidence your engineers can check. Read-only, outbound-only, every step audited. Pilots planned for 2027.";

export const metadata: Metadata = pageMetadata({ title: "jNI for enterprise", description, path: "/jni/enterprise" });

// The customer's problem, in their words. No numbers or outcome claims.
const problems = [
  {
    title: "Alerts, not answers",
    body: "Monitoring tells the team that something is wrong. It rarely says why. The root cause still has to be worked out by hand.",
  },
  {
    title: "Evidence is scattered",
    body: "The facts sit across devices, tools, sites and teams. Engineers log in to box after box and piece the story together.",
  },
  {
    title: "It all lands on a few people",
    body: "The engineers who know the network best get pulled into every incident, and what they learn stays in their heads.",
  },
];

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
        title="Root cause across multi-site networks, with evidence your engineers can check"
        lede="For network operations and engineering teams. jNI collects read-only facts, runs the investigation and shows its working."
        primary={{ label: "Talk to us about a pilot", href: "/contact?topic=pilot" }}
        secondary={{ label: "How jNI works", href: "/jni/how-it-works" }}
        visual={
          <div className="lit flex aspect-[4/3] w-full items-center justify-center rounded-[20px] p-6 md:p-10">
            <NetworkDiagram />
          </div>
        }
      >
        <Reveal enter delay={200} className="mt-10">
          <StatusNote>Design complete · Pilots planned for 2027</StatusNote>
        </Reveal>
      </PageHero>

      <Section
        id="problem" tone="white"
        label="The problem"
        title="More monitoring has not made the cause easier to find"
        lede="Large networks are well watched. Working out why something broke is still slow, manual work."
      >
        <Columns items={problems} />
      </Section>

      <Section id="how" label="How it works" title="Collector, platform, portal">
        <NumberedList items={how} />
      </Section>

      <Section
        id="focus" tone="white"
        label="Focus and controls"
        title="Routing and BGP first, with controls your security team can sign off"
        lede="The enterprise path starts where multi-site incidents are hardest to trace. Wireless and access follow."
      >
        <ul className="grid gap-4 md:grid-cols-2">
          {controls.map((c) => (
            <li key={c} className={`flex items-center gap-4 p-6 md:p-8 ${TILE}`}>
              <Check size={18} strokeWidth={2} aria-hidden="true" className="shrink-0 text-accent" />
              <h3 className={`text-ink ${H3}`}>{c}</h3>
            </li>
          ))}
        </ul>
      </Section>

      <CtaBand
        title="Run a pilot with us"
        lede="A pilot is a short trial of jNI on your network, run with your network team, with success criteria agreed in writing first."
        primary={{ label: "Talk to us about a pilot", href: "/contact?topic=pilot" }}
      />
    </>
  );
}

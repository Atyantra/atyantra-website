import type { Metadata } from "next";
import { CircleHelp, EyeOff, FileCheck2, Lock } from "lucide-react";
import { pageMetadata } from "@/lib/meta";
import { Reveal } from "@/components/Reveal";
import { Cells, CtaBand, PageHero, Section, Tile } from "@/components/sections";
import { company } from "@/content/site";

const description =
  "Atyantra is a technology company. We build products for the people who keep networks running, starting with jNI, and advise organisations on their commercial networks.";

export const metadata: Metadata = pageMetadata({ title: "About Atyantra", description, path: "/about" });

const principles = [
  {
    icon: FileCheck2,
    title: "Evidence before claims",
    body: "Nothing is stated without its proof beside it. Every finding shows where it came from and how old it is.",
  },
  {
    icon: EyeOff,
    title: "Read-only by default",
    body: "jNI looks at a network. In version 1 it never changes a device. People stay in charge of every change.",
  },
  {
    icon: Lock,
    title: "Your data stays in your control",
    body: "Only what a step needs leaves your site, with identifying values replaced, over an outbound-only signed connection.",
  },
  {
    icon: CircleHelp,
    title: "Honest about what we do not know",
    body: "“Cause not determined yet” is a valid answer. We would rather say that than guess.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* PLACEHOLDER: founder to confirm company facts (docs/rework-2026-12.md, section 7). */}
      <PageHero
        label="About"
        title="We build for the people who keep networks running."
        lede={`Atyantra is a technology company working in ${company.locations}. Our first product is jNI, a network troubleshooting AI. We also advise organisations on their commercial networks.`}
        primary={{ label: "See jNI", href: "/jni" }}
        secondary={{ label: "Talk to us", href: "/contact" }}
      />

      <Section id="what" label="What we do" title="A product company with a consulting practice.">
        <div className="grid gap-4 md:grid-cols-2">
          <Reveal>
            <Tile
              dark
              label="Product · pre-launch"
              title="jNI"
              lead="Finds why a network is broken."
              body="Read-only checks, a root cause, and a label on every finding."
              href="/jni"
              cta="See jNI"
            />
          </Reveal>
          <Reveal delay={60}>
            <Tile
              label="Services"
              title="Network consulting"
              lead="Design, run, fix."
              body="Advice for organisations on their commercial networks."
              href="/services"
              cta="See services"
            />
          </Reveal>
        </div>
      </Section>

      <Section
        id="principles"
        label="How we build"
        title="Trust is the product."
        lede="Four rules we hold ourselves to, in the product and on this site."
      >
        <Cells items={principles} cols={2} />
      </Section>

      <CtaBand
        title="Talk to us."
        lede="Early access, a pilot, or a question about your network. Pick what you need and we will write back."
        primary={{ label: "Get in touch", href: "/contact" }}
      />
    </>
  );
}

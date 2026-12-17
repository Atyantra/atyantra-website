import type { Metadata } from "next";
import { pageMetadata } from "@/lib/meta";
import { Columns, CtaBand, LinkRows, PageHero, Section } from "@/components/sections";
import { company } from "@/content/site";

const description =
  "Atyantra is a technology company. We build products for the people who keep networks running, starting with jNI, and advise organisations on their commercial networks.";

export const metadata: Metadata = pageMetadata({ title: "About Atyantra", description, path: "/about" });

const principles = [
  {
    title: "Evidence before claims",
    body: "Nothing is stated without its proof beside it. Every finding shows where it came from and how old it is.",
  },
  {
    title: "Read-only by default",
    body: "jNI looks at a network. In version 1 it never changes a device. People stay in charge of every change.",
  },
  {
    title: "Your data stays in your control",
    body: "Only what a step needs leaves your site, with identifying values replaced, over an outbound-only signed connection.",
  },
  {
    title: "Honest about what we do not know",
    body: "“Cause not determined yet” is a valid answer. We would rather say that than guess.",
  },
];

const work = [
  {
    title: "jNI",
    note: "Our first product: a network troubleshooting AI that finds why a network is broken and labels every finding. Pre-launch.",
    href: "/jni",
  },
  {
    title: "Network consulting",
    note: "Advice for organisations on designing, running and fixing their commercial networks.",
    href: "/services",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* PLACEHOLDER: founder to confirm company facts (docs/rework-2026-12.md, section 7). */}
      <PageHero
        label="About"
        title="We build for the people who keep networks running"
        lede={`Atyantra is a technology company working in ${company.locations}. Our first product is jNI, a network troubleshooting AI. We also advise organisations on their commercial networks.`}
        primary={{ label: "See jNI", href: "/jni" }}
        secondary={{ label: "Talk to us", href: "/contact" }}
      />

      <Section id="what" tone="white" label="What we do" title="A product company with a consulting practice">
        <LinkRows items={work} />
      </Section>

      <Section
        id="principles"
        label="How we build"
        title="How we build"
        lede="Four rules we hold ourselves to, in the product and on this site."
      >
        <Columns items={principles} cols={4} />
      </Section>

      <CtaBand
        title="Talk to us"
        lede="Early access, a pilot, or a question about your network. Pick what you need and we will write back."
        primary={{ label: "Get in touch", href: "/contact" }}
      />
    </>
  );
}

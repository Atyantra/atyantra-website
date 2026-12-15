import type { Metadata } from "next";
import { pageMetadata } from "@/lib/meta";
import Link from "next/link";
import { HeroVideo } from "@/components/HeroVideo";
import { Reveal } from "@/components/Reveal";
import { CtaBand, NumberedList, PathCard, Section } from "@/components/sections";
import { company } from "@/content/site";
import { BODY, BTN_PRIMARY, BTN_SECONDARY, CHIP, CONTAINER, H1, SUB } from "@/lib/ui";

export const metadata: Metadata = pageMetadata({
  title: "Atyantra · Network troubleshooting AI and network consulting",
  description:
    "Atyantra builds technology products. Our first is jNI, a network troubleshooting AI that finds why a network is broken and shows the evidence.",
  path: "/",
  absoluteTitle: true,
});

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

export default function Home() {
  return (
    <>
      <HeroVideo />
      {/* Content sits above the fixed video layer (z-1). */}
      <div className="relative z-[2]">
      <section className="hero-over flex min-h-[100svh] flex-col justify-center pt-24 sm:pt-28">
        <div className={`${CONTAINER} pb-16`}>
          <Reveal delay={150} className="mb-5 inline-block">
            <span className={CHIP}>Atyantra</span>
          </Reveal>
          <Reveal delay={280}>
            <h1 className={`max-w-5xl text-ink ${H1}`}>
              We build technology products. Our first is jNI.
            </h1>
          </Reveal>
          <Reveal delay={380} className="mt-6 max-w-[60ch]">
            <p className={`text-ink/85 ${SUB}`}>
              jNI finds why a network is broken and shows the evidence. It checks the network
              without changing anything, works out the root cause, and explains it in plain words.
            </p>
          </Reveal>
          <Reveal delay={480} className="mt-8 flex flex-wrap gap-3">
            <Link href="/jni" className={BTN_PRIMARY}>
              See jNI
            </Link>
            <Link href="/contact" className={BTN_SECONDARY}>
              Talk to us
            </Link>
          </Reveal>
        </div>
      </section>

      <Section
        id="products"
        label="What we do"
        title="One product, and the network experience behind it."
      >
        <div className="grid max-w-5xl gap-5 md:grid-cols-2">
          <Reveal delay={100} className="h-full">
            <PathCard
              dark
              label="Product · pre-launch"
              title="jNI"
              body="A network troubleshooting AI. Describe the problem; jNI runs read-only checks, finds the root cause, and labels every finding as fact, inference or unknown."
              href="/jni"
              cta="See jNI"
            />
          </Reveal>
          <Reveal delay={200} className="h-full">
            <PathCard
              label="Services"
              title="Network consulting"
              body="Advice for organisations on designing, running and fixing commercial networks."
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
        lede="Four rules we hold ourselves to, in the product and in this site."
      >
        <NumberedList items={principles} />
      </Section>

      <Section id="about" label="About" title="About Atyantra.">
        <Reveal delay={150} className="max-w-[62ch]">
          {/* PLACEHOLDER: founder to confirm company facts. */}
          <p className={`text-ink/80 ${BODY}`}>
            Atyantra is a technology company working in {company.locations}. We build products
            for the people who keep networks running, starting with jNI, and we advise
            organisations on their commercial networks.
          </p>
        </Reveal>
      </Section>

      <CtaBand
        title="Want to try jNI before it launches?"
        lede="Join early access and we will write to you when the first version opens."
        primary={{ label: "Join early access", href: "/contact?topic=early-smb" }}
        secondary={{ label: "Talk to us", href: "/contact" }}
      />
      </div>
    </>
  );
}

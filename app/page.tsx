import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { pageMetadata } from "@/lib/meta";
import { HeroVideo } from "@/components/HeroVideo";
import { Reveal } from "@/components/Reveal";
import { MiniReport } from "@/components/jni";
import { Columns, CtaBand, LinkRows, Section } from "@/components/sections";
import { BTN_GHOST_LIGHT, BTN_LIGHT, H1, SUB, WIDE } from "@/lib/ui";

export const metadata: Metadata = pageMetadata({
  title: "Atyantra · Network troubleshooting AI and network consulting",
  description:
    "Atyantra builds technology products. Our first is jNI, a network troubleshooting AI that finds why a network is broken and shows the evidence.",
  path: "/",
  absoluteTitle: true,
});

const offer = [
  {
    title: "jNI",
    note: "Network troubleshooting AI. Read-only checks, a root cause, and a label on every finding. Pre-launch.",
    href: "/jni",
  },
  {
    title: "Small and medium business",
    note: "“Why is the internet down?” answered in plain English, for offices up to about 500 devices.",
    href: "/jni/small-business",
  },
  {
    title: "Enterprise",
    note: "Root cause across sites, with evidence your engineers can check. Pilots are planned.",
    href: "/jni/enterprise",
  },
  {
    title: "Network consulting",
    note: "Advice for organisations on designing, running and fixing their commercial networks.",
    href: "/services",
  },
];

const trust = [
  {
    title: "Read-only",
    body: "jNI looks at devices. It does not change them. In version 1, every fix is a step a person performs.",
  },
  {
    title: "Evidence on every finding",
    body: "Each finding is labelled fact, inference or unknown, with where it came from and how old it is.",
  },
  {
    title: "Only what a step needs leaves your site",
    body: "Identifying values are replaced before they leave, over an outbound-only signed connection.",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero: the city video as the scene, text on its calm left side, the
          report rising from the bottom edge. */}
      <section className={`${WIDE} pt-[76px]`}>
        <div className="relative isolate overflow-hidden rounded-[20px] bg-ink lg:min-h-[min(860px,calc(100svh-96px))]">
          <HeroVideo />
          <div aria-hidden="true" className="hero-shade absolute inset-0" />
          <div className="relative grid gap-12 px-6 pt-20 sm:px-10 md:px-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:pt-28">
            <div className="lg:pb-28">
              <Reveal enter>
                <h1 className={`max-w-[20ch] text-white ${H1}`}>
                  We build technology products. Our first is jNI.
                </h1>
              </Reveal>
              <Reveal enter delay={50} className="mt-6 max-w-[34rem]">
                <p className={`text-white/75 ${SUB}`}>
                  jNI finds why a network is broken and shows the evidence. It checks the network
                  without changing anything, works out the root cause, and explains it in plain words.
                </p>
              </Reveal>
              <Reveal enter delay={100} className="mt-10 flex flex-wrap gap-3">
                <Link href="/jni" className={BTN_LIGHT}>
                  See jNI
                </Link>
                <Link href="/contact" className={BTN_GHOST_LIGHT}>
                  Talk to us
                </Link>
              </Reveal>
            </div>
            <Reveal enter delay={150} className="self-end lg:justify-self-end">
              <div className="w-full max-w-[440px] translate-y-16">
                <MiniReport />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <Section id="what-we-do" label="What we do" title="One product, and the network experience behind it">
        <LinkRows items={offer} />
      </Section>

      <Section
        id="trust"
        label="How we build"
        title="Trust is the product"
        lede="Three rules jNI works within. The full list is on the security page."
      >
        <Columns items={trust} />
        <Link
          href="/security"
          className="inline-flex items-center gap-2 self-start font-medium text-ink underline-offset-4 hover:underline"
        >
          How jNI handles your network
          <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
        </Link>
      </Section>

      <CtaBand
        title="Want to try jNI before it launches?"
        lede="Join early access and we will write to you when the first version opens."
        primary={{ label: "Join early access", href: "/contact?topic=early-smb" }}
        secondary={{ label: "Talk to us", href: "/contact" }}
      />
    </>
  );
}

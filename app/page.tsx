import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, EyeOff, FileCheck2, ShieldCheck } from "lucide-react";
import { pageMetadata } from "@/lib/meta";
import { HeroVideo } from "@/components/HeroVideo";
import { Reveal } from "@/components/Reveal";
import { MiniReport } from "@/components/jni";
import { Cells, CtaBand, Section, Tile } from "@/components/sections";
import { BTN_GHOST_LIGHT, BTN_LIGHT, H1, LABEL, SUB, WIDE } from "@/lib/ui";

export const metadata: Metadata = pageMetadata({
  title: "Atyantra · Network troubleshooting AI and network consulting",
  description:
    "Atyantra builds technology products. Our first is jNI, a network troubleshooting AI that finds why a network is broken and shows the evidence.",
  path: "/",
  absoluteTitle: true,
});

const trust = [
  {
    icon: EyeOff,
    title: "Read-only",
    body: "jNI looks at devices. It does not change them. In version 1, every fix is a step a person performs.",
  },
  {
    icon: FileCheck2,
    title: "Evidence on every finding",
    body: "Each finding is labelled fact, inference or unknown, with where it came from and how old it is.",
  },
  {
    icon: ShieldCheck,
    title: "Only what a step needs leaves your site",
    body: "Identifying values are replaced before they leave, over an outbound-only signed connection.",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero: rounded dark panel with the city video (Cloudflare reference). */}
      <section className={`${WIDE} pt-[76px]`}>
        <div className="relative isolate flex min-h-[min(820px,88svh)] flex-col items-center justify-center overflow-hidden rounded-[28px] bg-ink px-6 py-24 text-center">
          <HeroVideo />
          <div
            aria-hidden="true"
            className="hero-shade absolute inset-0"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 -bottom-48 mx-auto h-96 w-4/5 rounded-full bg-accent/30 blur-[100px]"
          />
          <div className="relative">
            <Reveal className="mb-6 inline-block">
              <span className={`rounded-full border border-white/25 bg-white/10 px-3 py-1 text-white/85 backdrop-blur-md ${LABEL}`}>
                Atyantra
              </span>
            </Reveal>
            <Reveal delay={60}>
              <h1 className={`mx-auto max-w-5xl text-white ${H1}`}>
                We build technology products. Our first is jNI.
              </h1>
            </Reveal>
            <Reveal delay={120} className="mx-auto mt-6 max-w-[58ch]">
              <p className={`text-white/80 ${SUB}`}>
                jNI finds why a network is broken and shows the evidence. It checks the network
                without changing anything, works out the root cause, and explains it in plain words.
              </p>
            </Reveal>
            <Reveal delay={180} className="mt-9 flex flex-wrap justify-center gap-3">
              <Link href="/jni" className={BTN_LIGHT}>
                See jNI
              </Link>
              <Link href="/contact" className={BTN_GHOST_LIGHT}>
                Talk to us
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <Section
        id="what-we-do"
        label="What we do"
        title="One product, and the network experience behind it."
      >
        <div className="grid gap-4 md:grid-cols-6">
          <Reveal className="md:col-span-4">
            <Tile
              dark
              label="Product · pre-launch"
              title="jNI"
              lead="Find out why, not just that."
              body="Describe the problem. jNI runs read-only checks, finds the root cause, and labels every finding as fact, inference or unknown."
              href="/jni"
              cta="See jNI"
            >
              <div className="mx-auto max-w-[460px]">
                <MiniReport />
              </div>
            </Tile>
          </Reveal>
          <Reveal delay={60} className="md:col-span-2">
            <Tile
              label="Services"
              title="Network consulting"
              lead="Design, run, fix."
              body="Advice for organisations on their commercial networks."
              href="/services"
              cta="See services"
            />
          </Reveal>
          <Reveal delay={100} className="md:col-span-3">
            <Tile
              label="Solutions"
              title="Small and medium business"
              lead="“Why is the internet down?”"
              body="Answered in plain English, with numbered steps, for offices up to about 500 devices."
              href="/jni/small-business"
              cta="For small and medium business"
            />
          </Reveal>
          <Reveal delay={140} className="md:col-span-3">
            <Tile
              label="Solutions"
              title="Enterprise"
              lead="Root cause across sites."
              body="With evidence your engineers can check. Pilots are planned."
              href="/jni/enterprise"
              cta="For enterprise"
            />
          </Reveal>
        </div>
      </Section>

      <Section
        id="trust"
        label="How we build"
        title="Trust is the product."
        lede="Three rules jNI works within. The full list is on the security page."
      >
        <Cells items={trust} />
        <Reveal>
          <Link
            href="/security"
            className="inline-flex items-center gap-1.5 font-medium text-ink underline-offset-4 hover:underline"
          >
            How jNI handles your network
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </Reveal>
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

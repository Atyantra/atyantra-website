import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/meta";
import { HeroVideo } from "@/components/HeroVideo";
import { Reveal } from "@/components/Reveal";
import { JniWindow } from "@/components/jni";
import { NetworkDiagram } from "@/components/NetworkDiagram";
import { Check } from "lucide-react";
import { CtaBand, Section, Tile } from "@/components/sections";
import { BTN_GHOST_LIGHT, BTN_LIGHT, BTN_PRIMARY, BTN_SECONDARY, H1, SUB, WIDE } from "@/lib/ui";

export const metadata: Metadata = pageMetadata({
  title: "Atyantra · Network troubleshooting AI and network consulting",
  description:
    "Atyantra builds technology products. Our first is jNI, a network troubleshooting AI that finds why a network is broken and shows the evidence.",
  path: "/",
  absoluteTitle: true,
});

// How the company works. Values, not product features: the product's
// controls live on /security.
const values = [
  {
    title: "Evidence before claims",
    body: "We say what we know, and show how we know it.",
  },
  {
    title: "People stay in charge",
    body: "Our tools advise. The people who run the network decide.",
  },
  {
    title: "Honest about the unknown",
    body: "“Not determined yet” is a valid answer. We would rather say it than guess.",
  },
];

const solutions = [
  {
    title: "Small and medium business",
    note: "For offices up to about 500 devices. “Why is the internet down?” answered in plain English, for the owner, the office IT admin and the technician they call.",
    href: "/jni/small-business",
    cta: "jNI for small business",
    facts: [
      "Internet, DNS, DHCP, Wi-Fi and printer faults",
      "Planned as a Windows app; your network map stays on the laptop",
      "Works with MikroTik and Cisco IOS today",
    ],
  },
  {
    title: "Enterprise",
    note: "For multi-site networks. Root cause across sites, routing and BGP first, with evidence your engineers can check. Pilots are planned.",
    href: "/jni/enterprise",
    cta: "jNI for enterprise",
    facts: [
      "A Linux collector inside your network, as a container or VM",
      "Read-only accounts and an outbound-only, signed connection",
      "An audit record of every step",
    ],
  },
];

export default function Home() {
  return (
    <>
      {/* Hero: the city video fills the first screen; the company's claim on
          the calm left, its values along the bottom edge. */}
      <section className={`${WIDE} pt-[72px]`}>
        <div className="relative isolate flex min-h-[calc(100svh-88px)] flex-col justify-between overflow-hidden rounded-[20px] bg-ink">
          <HeroVideo />
          <div aria-hidden="true" className="hero-shade absolute inset-0" />
          <div className="relative px-6 pt-16 sm:px-10 md:px-14 lg:pt-24">
            <Reveal enter>
              <h1 className={`max-w-[17ch] text-white ${H1}`}>
                We build technology products. Our first is jNI.
              </h1>
            </Reveal>
            <Reveal enter delay={60} className="mt-6 max-w-[36rem]">
              <p className={`text-white/80 ${SUB}`}>
                Atyantra is a technology company. jNI, our network troubleshooting AI, finds why a
                network is broken and shows the evidence. We also advise organisations on their
                commercial networks.
              </p>
            </Reveal>
            <Reveal enter delay={120} className="mt-10 flex flex-wrap gap-3">
              <Link href="/jni" className={BTN_LIGHT}>
                Explore jNI
              </Link>
              <Link href="/contact" className={BTN_GHOST_LIGHT}>
                Talk to us
              </Link>
            </Reveal>
          </div>
          <Reveal enter delay={200} className="relative mt-16">
            <ul className="grid border-t border-white/15 md:grid-cols-3">
              {values.map((v, i) => (
                <li
                  key={v.title}
                  className={`px-6 py-6 sm:px-10 md:px-14 md:py-8 ${i > 0 ? "border-t border-white/15 md:border-t-0 md:border-l" : ""}`}
                >
                  <p className="text-[17px] font-medium text-white">{v.title}</p>
                  <p className="mt-1.5 max-w-[34ch] text-[15px] leading-6 text-white/75">{v.body}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <Section
        id="what-we-do"
        label="What we do"
        title="A product company with a consulting practice"
        lede="We build software for the people who keep networks running, and we bring the same experience to organisations that need advice on theirs."
      >
        <div className="grid gap-4 lg:grid-cols-2">
          <Tile
            label="Product"
            title="jNI"
            body="A network troubleshooting AI. Describe the problem; jNI checks the network read-only, finds the root cause and labels every finding. Pre-launch."
            href="/jni"
            cta="Explore jNI"
          >
            <div className="lit -mx-8 -mb-8 h-[280px] overflow-hidden px-8 pt-8 md:h-[300px]">
              <JniWindow compact />
            </div>
          </Tile>
          <Tile
            label="Services"
            title="Network consulting"
            body="Advice for organisations on designing, running and fixing their commercial networks, from a single office to many sites."
            href="/services"
            cta="See our services"
          >
            <div className="lit -mx-8 -mb-8 flex h-[280px] items-center justify-center overflow-hidden px-8 md:h-[300px]">
              <NetworkDiagram className="max-w-[520px]" />
            </div>
          </Tile>
        </div>
      </Section>

      <Section
        id="jni"
        label="jNI"
        tone="white"
        title="Find out why the network broke, with the evidence beside it"
        lede="Describe the problem in plain words. jNI checks the network without changing anything, works out the most likely cause, and labels each finding as fact, inference or unknown."
        actions={
          <>
            <Link href="/jni/how-it-works" className={BTN_PRIMARY}>
              See how jNI works
            </Link>
            <Link href="/contact?topic=early-smb" className={BTN_SECONDARY}>
              Join early access
            </Link>
          </>
        }
      >
        <div className="lit rounded-[20px] p-4 sm:p-8 lg:p-14">
          <JniWindow />
        </div>
      </Section>

      <Section
        id="solutions"
        label="Solutions"
        tone="dark"
        title="One product for two kinds of network"
        lede="A small office and a multi-site enterprise break in different ways, so jNI is set up differently for each."
      >
        <div className="grid gap-4 lg:grid-cols-2">
          {solutions.map((s) => (
            <Tile key={s.href} dark title={s.title} body={s.note} href={s.href} cta={s.cta}>
              <ul className="lit-dark -mx-8 -mb-8 grid gap-px border-t border-white/10 px-8 py-6">
                {s.facts.map((f) => (
                  <li key={f} className="flex items-center gap-3 py-2 text-[15px] text-inkfg/85">
                    <Check size={16} strokeWidth={2} aria-hidden="true" className="shrink-0 text-[#7aa2ff]" />
                    {f}
                  </li>
                ))}
              </ul>
            </Tile>
          ))}
        </div>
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

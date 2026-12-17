import type { Metadata } from "next";
import { pageMetadata } from "@/lib/meta";
import { Reveal } from "@/components/Reveal";
import { Wireframe } from "@/components/Wireframe";
import { MiniReport, StatusList } from "@/components/jni";
import { CtaBand, PageHero, Section, StatusNote, Tile } from "@/components/sections";

const description =
  "jNI is a network troubleshooting AI. Describe the problem; jNI checks the network read-only, finds the root cause, and labels each finding as fact, inference or unknown.";

export const metadata: Metadata = pageMetadata({ title: "jNI, network troubleshooting AI", description, path: "/jni" });

export default function JniPage() {
  return (
    <>
      <PageHero
        label="jNI by Atyantra"
        title="Find out why the network is broken, with the evidence."
        lede="jNI is a network troubleshooting AI. Describe the problem. jNI checks the network, finds the root cause, and shows each finding labelled as fact, inference or unknown."
        primary={{ label: "Join early access", href: "/contact?topic=early-smb" }}
        secondary={{ label: "How it works", href: "/jni/how-it-works" }}
        visual={<Wireframe className="aspect-[4/3] w-full lg:aspect-square" />}
      >
        <Reveal delay={240} className="mt-8">
          <StatusNote>Pre-launch · diagnose-only in version 1</StatusNote>
        </Reveal>
      </PageHero>

      <Section id="what" label="What jNI does" title="The cause, the evidence, the steps.">
        <div className="grid gap-4 md:grid-cols-6">
          <Reveal className="md:col-span-3 md:row-span-2">
            <Tile
              dark
              lead="Every finding carries a label."
              body="Fact, inference, unknown or conflict, with where it came from and how old it is. When jNI cannot tell, it says so."
              href="/jni/how-it-works"
              cta="See the labels"
            >
              <MiniReport />
            </Tile>
          </Reveal>
          <Reveal delay={60} className="md:col-span-3">
            <Tile
              lead="Read-only."
              body="jNI looks at your router, switches and access points. It does not change them. In version 1, every fix is a step a person performs."
            />
          </Reveal>
          <Reveal delay={100} className="md:col-span-3">
            <Tile
              lead="Plain words."
              body="jNI says what it checked, what it found and what it could not find, then gives numbered steps a person can follow."
            />
          </Reveal>
        </div>
      </Section>

      <Section id="paths" label="Choose your path" title="One product, two kinds of network.">
        <div className="grid gap-4 md:grid-cols-2">
          <Reveal className="h-full">
            <Tile
              label="Offices up to about 500 devices"
              title="Small and medium business"
              lead="No network person on staff?"
              body="Plain-English answers to “why is the internet down?” for the owner, the office IT admin and the technician they call."
              href="/jni/small-business"
              cta="For small and medium business"
            />
          </Reveal>
          <Reveal delay={60} className="h-full">
            <Tile
              dark
              label="Multi-site organisations"
              title="Enterprise"
              lead="Alerts tell you something broke."
              body="jNI is being designed to find out why, across sites, with evidence your engineers can check."
              href="/jni/enterprise"
              cta="For enterprise"
            />
          </Reveal>
        </div>
      </Section>

      <Section
        id="status"
        label="Where jNI stands"
        title="Pre-launch, and honest about it."
        lede="jNI is being built now. This is what exists today and what is planned."
      >
        <StatusList />
      </Section>

      <CtaBand
        title="Use jNI before it launches."
        lede="Join early access and we will write to you when the first version opens. Nothing is sold and no payment is taken."
        primary={{ label: "Join early access", href: "/contact?topic=early-smb" }}
        secondary={{ label: "Talk to us about a pilot", href: "/contact?topic=pilot" }}
      />
    </>
  );
}

import type { Metadata } from "next";
import { pageMetadata } from "@/lib/meta";
import { Reveal } from "@/components/Reveal";
import { FlowCompare, LabelLegend, SampleFinding, StatusList } from "@/components/jni";
import { CtaBand, NumberedList, PageHero, PathCard, Section } from "@/components/sections";
import { howItWorks, rules } from "@/content/jni";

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
        secondary={{ label: "How it works", href: "#how-it-works" }}
      />

      <Section id="paths" label="Choose your path" title="One product, two kinds of network.">
        <div className="grid max-w-5xl gap-5 md:grid-cols-2">
          <Reveal delay={100} className="h-full">
            <PathCard
              label="Offices up to about 500 devices"
              title="Small and medium business"
              body="For the owner, the office IT admin, the technician they call, and managed-service technicians. Plain-English answers to “why is the internet down?”."
              href="/jni/small-business"
              cta="For small and medium business"
            />
          </Reveal>
          <Reveal delay={200} className="h-full">
            <PathCard
              dark
              label="Multi-site organisations"
              title="Enterprise"
              body="For network operations and engineering teams. Root cause across sites, with evidence your engineers can check."
              href="/jni/enterprise"
              cta="For enterprise"
            />
          </Reveal>
        </div>
      </Section>

      <Section id="how-it-works" label="How it works" title="From symptom to root cause.">
        <NumberedList items={howItWorks} />
      </Section>

      <Section
        id="compare"
        label="What changes"
        title="Fewer steps between the symptom and the cause."
        lede="jNI ends at the cause and the evidence. In version 1, the fix is a set of steps a person performs."
      >
        <FlowCompare />
      </Section>

      <Section
        id="evidence"
        label="What we mean by evidence"
        title="Every finding carries a label."
        lede="Each finding says what kind of statement it is, where it came from and how old it is. When jNI cannot tell, it says so."
      >
        <LabelLegend />
        <SampleFinding />
      </Section>

      <Section id="rules" label="Rules" title="Five rules jNI works within.">
        <NumberedList items={rules} />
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

import type { Metadata } from "next";
import { pageMetadata } from "@/lib/meta";
import { H3, TILE } from "@/lib/ui";
import { FlowCompare, LabelLegend, SampleFinding } from "@/components/jni";
import { CtaBand, NumberedList, PageHero, Section } from "@/components/sections";
import { howItWorks, rules } from "@/content/jni";

const description =
  "How jNI works: describe the symptom, jNI runs read-only checks, reasons over the facts, and returns the cause with labelled evidence and numbered steps.";

export const metadata: Metadata = pageMetadata({
  title: "How jNI works",
  description,
  path: "/jni/how-it-works",
});

export default function HowItWorksPage() {
  return (
    <>
      <PageHero
        label="jNI · How it works"
        title="From symptom to root cause, with the working shown"
        lede="Four steps, five rules, and a label on every finding. This is how jNI gets from “the internet is down” to a cause you can check."
        primary={{ label: "Join early access", href: "/contact?topic=early-smb" }}
        secondary={{ label: "Security", href: "/security" }}
      />

      <Section id="steps" tone="white" label="Four steps" title="What happens when you ask">
        <NumberedList items={howItWorks} />
      </Section>

      <Section
        id="compare"
        label="What changes"
        title="Fewer steps between the symptom and the cause"
        lede="jNI ends at the cause and the evidence. In version 1, the fix is a set of steps a person performs."
      >
        <FlowCompare />
      </Section>

      <Section
        id="evidence" tone="white"
        label="What we mean by evidence"
        title="Every finding carries a label"
        lede="Each finding says what kind of statement it is, where it came from and how old it is. When jNI cannot tell, it says so."
      >
        <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
          <div className={`p-8 ${TILE}`}>
            <h3 className={`text-ink ${H3}`}>The four labels</h3>
            <div className="mt-6 [&_dl]:sm:grid-cols-1">
              <LabelLegend />
            </div>
          </div>
          <SampleFinding />
        </div>
      </Section>

      <Section id="rules" label="Rules" title="Five rules jNI works within">
        <NumberedList items={rules} />
      </Section>

      <CtaBand
        title="See it on your own network"
        lede="Join early access and we will write to you when the first version opens."
        primary={{ label: "Join early access", href: "/contact?topic=early-smb" }}
        secondary={{ label: "Talk to us about a pilot", href: "/contact?topic=pilot" }}
      />
    </>
  );
}

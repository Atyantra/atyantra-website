import type { Metadata } from "next";
import { pageMetadata } from "@/lib/meta";
import { Reveal } from "@/components/Reveal";
import { LabelLegend } from "@/components/jni";
import { NumberedList, PageHero, Section } from "@/components/sections";
import { rules } from "@/content/jni";
import { company } from "@/content/site";
import { BODY, BTN_PRIMARY, H3 } from "@/lib/ui";

const description =
  "How jNI handles your network and your data: read-only access, outbound-only signed connections, only what a step needs leaves your site, and how to report a vulnerability.";

export const metadata: Metadata = pageMetadata({ title: "Security and trust", description, path: "/security" });

const leaves = [
  "The facts a check needs, such as an interface state or a lookup result",
  "With identifying values, such as names and addresses, replaced before they leave",
];

const stays = [
  "Your network map (in the planned desktop app, it stays on the laptop)",
  "Anything a check does not need",
];

export default function SecurityPage() {
  return (
    <>
      <PageHero
        label="Security and trust"
        title="Read-only by default. Your data in your control."
        lede="jNI is built to look, not touch. This page says what it does with your network and your data, in plain words."
      />

      <Section id="rules" label="The rules" title="Five rules jNI works within.">
        <NumberedList items={rules} />
      </Section>

      <Section
        id="data"
        label="Data"
        title="What leaves a small-office laptop, and what does not."
      >
        <Reveal delay={150} className="grid max-w-4xl gap-6 sm:grid-cols-2">
          {[
            { h: "Leaves the site", items: leaves },
            { h: "Stays on site", items: stays },
          ].map((col) => (
            <div key={col.h} className="rounded-2xl border border-ink/15 bg-white/55 p-6 backdrop-blur-md">
              <h3 className={`text-ink ${H3}`}>{col.h}</h3>
              <ul className={`mt-3 space-y-2 text-ink/75 ${BODY}`}>
                {col.items.map((i) => (
                  <li key={i} className="flex gap-2">
                    <span aria-hidden="true" className="mt-[0.6em] h-1 w-1 shrink-0 rounded-full bg-ink/60" />
                    {i}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </Reveal>
      </Section>

      <Section
        id="evidence"
        label="Evidence"
        title="How findings are labelled."
        lede="Every finding carries one of four labels, with its source and how old it is."
      >
        <LabelLegend />
      </Section>

      <Section
        id="report"
        label="Report a vulnerability"
        title="Found a security issue?"
        lede="Email our security team with enough detail to reproduce it. Please do not share the issue publicly until we have had a chance to respond."
      >
        <Reveal delay={150}>
          <a href={`mailto:${company.email.security}?subject=Security%20report`} className={BTN_PRIMARY}>
            Email {company.email.security}
          </a>
        </Reveal>
        <Reveal delay={250} className="max-w-[62ch]">
          <p className={`text-ink/75 ${BODY}`}>
            jNI is pre-launch. We do not claim any certification or completed audit, and will only
            publish one when it exists.
          </p>
        </Reveal>
      </Section>
    </>
  );
}

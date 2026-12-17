import type { Metadata } from "next";
import { pageMetadata } from "@/lib/meta";
import { Reveal } from "@/components/Reveal";
import { LabelLegend } from "@/components/jni";
import { NumberedList, PageHero, Section } from "@/components/sections";
import { rules } from "@/content/jni";
import { company } from "@/content/site";
import { BODY, BTN_PRIMARY, H3, TILE } from "@/lib/ui";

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
        title="Read-only by default. Your data in your control"
        lede="jNI reads from your network and never writes to it. Here is what it does with your network and your data."
      />

      <Section id="rules" tone="white" label="The rules" title="Five rules jNI works within">
        <NumberedList items={rules} />
      </Section>

      <Section
        id="data"
        label="Data"
        title="What leaves a small-office laptop, and what does not"
      >
        <Reveal className="grid gap-4 md:grid-cols-2">
          {[
            { h: "Leaves the site", items: leaves },
            { h: "Stays on site", items: stays },
          ].map((col) => (
            <div key={col.h} className={`p-8 ${TILE}`}>
              <h3 className={`text-ink ${H3}`}>{col.h}</h3>
              <ul className={`mt-4 space-y-3 text-ink/75 ${BODY}`}>
                {col.items.map((i) => (
                  <li key={i} className="flex gap-2">
                    <span aria-hidden="true" className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    {i}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </Reveal>
      </Section>

      <Section
        id="evidence" tone="white"
        label="Evidence"
        title="How findings are labelled"
        lede="Every finding carries one of four labels, with its source and how old it is."
      >
        <div className={`p-8 ${TILE}`}>
          <LabelLegend />
        </div>
      </Section>

      <Section
        id="report"
        label="Report a vulnerability"
        title="Found a security issue?"
        lede="Email our security team with enough detail to reproduce it. Keep the issue private until we have replied."
        actions={
          <a href={`mailto:${company.email.security}?subject=Security%20report`} className={BTN_PRIMARY}>
            Email {company.email.security}
          </a>
        }
      >
        <p className={`max-w-[62ch] p-8 text-ink/75 ${TILE} ${BODY}`}>
          jNI is pre-launch. We do not claim any certification or completed audit, and will publish
          one only when it exists.
        </p>
      </Section>
    </>
  );
}

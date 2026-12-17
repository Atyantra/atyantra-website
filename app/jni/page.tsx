import type { Metadata } from "next";
import { pageMetadata } from "@/lib/meta";
import { Reveal } from "@/components/Reveal";
import { Wireframe } from "@/components/Wireframe";
import { MiniReport, StatusList } from "@/components/jni";
import { CtaBand, LinkRows, NumberedList, PageHero, Section, StatusNote } from "@/components/sections";

const description =
  "jNI is a network troubleshooting AI. Describe the problem; jNI checks the network read-only, finds the root cause, and labels each finding as fact, inference or unknown.";

export const metadata: Metadata = pageMetadata({ title: "jNI, network troubleshooting AI", description, path: "/jni" });

const does = [
  {
    title: "A label on every finding",
    body: "Fact, inference, unknown or conflict, with where it came from and how old it is. When jNI cannot tell, it says so.",
  },
  {
    title: "Read-only",
    body: "jNI looks at your router, switches and access points. It does not change them. In version 1, every fix is a step a person performs.",
  },
  {
    title: "Plain words",
    body: "jNI says what it checked, what it found and what it could not find, then gives numbered steps a person can follow.",
  },
];

const paths = [
  {
    title: "Small and medium business",
    note: "Offices up to about 500 devices. Plain-English answers for the owner, the office IT admin and the technician they call.",
    href: "/jni/small-business",
  },
  {
    title: "Enterprise",
    note: "Multi-site organisations. Root cause across sites, with evidence your engineers can check. Pilots planned.",
    href: "/jni/enterprise",
  },
  {
    title: "How jNI works",
    note: "The four steps, the five rules, and what each evidence label means.",
    href: "/jni/how-it-works",
  },
];

export default function JniPage() {
  return (
    <>
      <PageHero
        label="jNI by Atyantra"
        title="Find out why the network is broken, with the evidence"
        lede="jNI is a network troubleshooting AI. Describe the problem. jNI checks the network, finds the root cause, and shows each finding labelled as fact, inference or unknown."
        primary={{ label: "Join early access", href: "/contact?topic=early-smb" }}
        secondary={{ label: "How it works", href: "/jni/how-it-works" }}
        visual={<Wireframe className="aspect-[4/3] w-full" />}
      >
        <Reveal enter delay={200} className="mt-10">
          <StatusNote>Pre-launch · diagnose-only in version 1</StatusNote>
        </Reveal>
      </PageHero>

      <Section id="what" label="What jNI does" title="The cause, the evidence, the steps">
        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
          <NumberedList items={does} />
          <div className="mx-auto w-full max-w-[440px]">
            <MiniReport />
          </div>
        </div>
      </Section>

      <Section id="paths" label="Choose your path" title="One product, two kinds of network">
        <LinkRows items={paths} />
      </Section>

      <Section
        id="status"
        label="Where jNI stands"
        title="Pre-launch, and honest about it"
        lede="jNI is being built now. This is what exists today and what is planned."
      >
        <StatusList />
      </Section>

      <CtaBand
        title="Use jNI before it launches"
        lede="Join early access and we will write to you when the first version opens. Nothing is sold and no payment is taken."
        primary={{ label: "Join early access", href: "/contact?topic=early-smb" }}
        secondary={{ label: "Talk to us about a pilot", href: "/contact?topic=pilot" }}
      />
    </>
  );
}

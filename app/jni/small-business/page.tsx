import type { Metadata } from "next";
import { HelpCircle, NotebookPen, RotateCcw } from "lucide-react";
import { pageMetadata } from "@/lib/meta";
import { Reveal } from "@/components/Reveal";
import { MiniReport } from "@/components/jni";
import { Cells, CtaBand, NumberedList, PageHero, Section, StatusNote, Tile } from "@/components/sections";
import { BODY } from "@/lib/ui";

const description =
  "jNI for small and medium offices: diagnoses internet, DNS, DHCP, Wi-Fi and printer problems, explains the cause in plain English, and gives numbered steps.";

export const metadata: Metadata = pageMetadata({ title: "jNI for small and medium business", description, path: "/jni/small-business" });

// The customer's problem, in their words. No numbers or outcome claims.
const problems = [
  {
    icon: HelpCircle,
    title: "No network person on staff",
    body: "When the internet stops, the owner or office manager is left guessing, or waiting for an outside technician to arrive.",
  },
  {
    icon: RotateCcw,
    title: "Restart and hope",
    body: "The usual fix is to restart the router and see. Sometimes it works. Nobody learns why it broke, so it breaks again.",
  },
  {
    icon: NotebookPen,
    title: "No record of what happened",
    body: "Each outage starts from zero. There is nothing written down to hand the next person who has to look at it.",
  },
];

const audience = [
  "Office owners",
  "Office IT admins",
  "The technician they call",
  "Managed-service technicians",
];

const does = [
  {
    title: "Diagnoses the everyday faults",
    body: "Internet down or slow, DNS, DHCP, address conflicts, Wi-Fi and printers. These are the faults jNI is being built and tested on first.",
  },
  {
    title: "Explains the cause in plain English",
    body: "No jargon wall. jNI says what it checked, what it found and what it could not find, in words an office owner can follow.",
  },
  {
    title: "Gives numbered steps",
    body: "Every answer ends with steps a person can follow. jNI does not change your devices.",
  },
  {
    title: "Works across brands",
    body: "Drivers for MikroTik and Cisco IOS devices exist today. TP-Link Omada and Ubiquiti UniFi controllers are the first Wi-Fi controllers, in progress.",
  },
];

export default function SmallBusinessPage() {
  return (
    <>
      <PageHero
        label="jNI · Small and medium business"
        title="Why is the internet down? Get an answer in plain English."
        lede="jNI checks your office network without changing anything, finds the most likely cause, and tells you what to do next."
        primary={{ label: "Join early access", href: "/contact?topic=early-smb" }}
        secondary={{ label: "How jNI works", href: "/jni/how-it-works" }}
      />

      <Section
        id="problem"
        label="The problem"
        title="Small offices run on networks nobody is watching."
        lede="The network is critical to the business, but there is rarely anyone whose job it is to understand it."
      >
        <Cells items={problems} />
      </Section>

      <Section id="what" label="What jNI does" title="The answer, the evidence, the steps.">
        <div className="grid items-stretch gap-4 lg:grid-cols-[1fr_1.1fr]">
          <Reveal>
            <Tile
              dark
              lead="An answer you can act on."
              body="What jNI checked, what it found, and what to do next, in one report."
            >
              <MiniReport />
            </Tile>
          </Reveal>
          <NumberedList items={does} cols={1} />
        </div>
      </Section>

      <Section id="for" label="Who it is for" title="Offices up to about 500 devices.">
        <Reveal>
          <ul className="flex max-w-4xl flex-wrap gap-3">
            {audience.map((a) => (
              <li key={a} className={`rounded-full border border-ink/10 bg-white/80 px-4 py-2 text-ink ${BODY}`}>
                {a}
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>

      <Section
        id="privacy"
        label="Your network stays yours"
        title="The map of your network stays on your laptop."
        lede="jNI for small offices is planned as a Windows app. Your network map is kept on that laptop, and only the facts a check needs are sent to Atyantra, with identifying values replaced."
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <Reveal>
            <Tile lead="A log of what was sent." body="The app will show you everything it sent to Atyantra, so you can check for yourself.">
              <StatusNote>Planned for the desktop app</StatusNote>
            </Tile>
          </Reveal>
          <Reveal delay={60}>
            <Tile lead="Read-only." body="jNI looks at your router, switches and access points. It does not change them." />
          </Reveal>
        </div>
      </Section>

      <CtaBand
        title="Be first to try jNI in your office."
        lede="Early access is a waiting list. Nothing is sold and no payment is taken. When the first version opens, we will write to you."
        primary={{ label: "Join early access", href: "/contact?topic=early-smb" }}
      />
    </>
  );
}


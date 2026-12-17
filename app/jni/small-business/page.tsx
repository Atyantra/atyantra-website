import type { Metadata } from "next";
import { pageMetadata } from "@/lib/meta";
import { MiniReport } from "@/components/jni";
import { Columns, CtaBand, NumberedList, PageHero, Section, StatusNote } from "@/components/sections";
import { BODY, H3 } from "@/lib/ui";

const description =
  "jNI for small and medium offices: diagnoses internet, DNS, DHCP, Wi-Fi and printer problems, explains the cause in plain English, and gives numbered steps.";

export const metadata: Metadata = pageMetadata({ title: "jNI for small and medium business", description, path: "/jni/small-business" });

// The customer's problem, in their words. No numbers or outcome claims.
const problems = [
  {
    title: "No network person on staff",
    body: "When the internet stops, the owner or office manager is left guessing, or waiting for an outside technician to arrive.",
  },
  {
    title: "Restart and hope",
    body: "The usual fix is to restart the router and see. Sometimes it works. Nobody learns why it broke, so it breaks again.",
  },
  {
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
        title="Why is the internet down? Get an answer in plain English"
        lede="jNI checks your office network without changing anything, finds the most likely cause, and tells you what to do next."
        primary={{ label: "Join early access", href: "/contact?topic=early-smb" }}
        secondary={{ label: "How jNI works", href: "/jni/how-it-works" }}
      />

      <Section
        id="problem"
        label="The problem"
        title="Small offices run on networks nobody is watching"
        lede="The network is critical to the business, but there is rarely anyone whose job it is to understand it."
      >
        <Columns items={problems} />
      </Section>

      <Section id="what" label="What jNI does" title="The answer, the evidence, the steps">
        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
          <NumberedList items={does} />
          <div className="mx-auto w-full max-w-[440px]">
            <MiniReport />
          </div>
        </div>
      </Section>

      <Section id="for" label="Who it is for" title="Offices up to about 500 devices">
        <ul className={`flex flex-wrap gap-x-8 gap-y-3 text-ink ${BODY}`}>
          {audience.map((a) => (
            <li key={a} className="flex items-center gap-3">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-[2px] bg-ink/60" />
              {a}
            </li>
          ))}
        </ul>
      </Section>

      <Section
        id="privacy"
        label="Your network stays yours"
        title="The map of your network stays on your laptop"
        lede="jNI for small offices is planned as a Windows app. Your network map is kept on that laptop, and only the facts a check needs are sent to Atyantra, with identifying values replaced."
      >
        <div className="grid gap-x-8 gap-y-12 md:grid-cols-2">
          <div className="border-t border-ink/15 pt-5">
            <h3 className={`text-ink ${H3}`}>A log of what was sent</h3>
            <p className={`mt-2 max-w-[44ch] text-ink/70 ${BODY}`}>
              The app will show you everything it sent to Atyantra, so you can check for yourself.
            </p>
            <div className="mt-4">
              <StatusNote>Planned for the desktop app</StatusNote>
            </div>
          </div>
          <div className="border-t border-ink/15 pt-5">
            <h3 className={`text-ink ${H3}`}>Read-only</h3>
            <p className={`mt-2 max-w-[44ch] text-ink/70 ${BODY}`}>
              jNI looks at your router, switches and access points. It does not change them.
            </p>
          </div>
        </div>
      </Section>

      <CtaBand
        title="Be first to try jNI in your office"
        lede="Early access is a waiting list. Nothing is sold and no payment is taken. When the first version opens, we will write to you."
        primary={{ label: "Join early access", href: "/contact?topic=early-smb" }}
      />
    </>
  );
}

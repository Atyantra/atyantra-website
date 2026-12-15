import type { Metadata } from "next";
import { pageMetadata } from "@/lib/meta";
import { Reveal } from "@/components/Reveal";
import { CtaBand, NumberedList, PageHero, Section, StatusNote } from "@/components/sections";
import { BODY, H3 } from "@/lib/ui";

const description =
  "jNI for small and medium offices: diagnoses internet, DNS, DHCP, Wi-Fi and printer problems, explains the cause in plain English, and gives numbered steps.";

export const metadata: Metadata = pageMetadata({ title: "jNI for small and medium business", description, path: "/jni/small-business" });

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
        secondary={{ label: "How jNI works", href: "/jni#how-it-works" }}
      />

      <Section id="for" label="Who it is for" title="Offices up to about 500 devices.">
        <Reveal delay={150}>
          <ul className="flex max-w-4xl flex-wrap gap-3">
            {audience.map((a) => (
              <li
                key={a}
                className={`rounded-full border border-ink/20 bg-white/55 px-4 py-2 text-ink backdrop-blur-md ${BODY}`}
              >
                {a}
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>

      <Section id="what" label="What it does" title="The answer, the evidence, the steps.">
        <NumberedList items={does} />
      </Section>

      <Section
        id="privacy"
        label="Your network stays yours"
        title="The map of your network stays on your laptop."
        lede="jNI for small offices is planned as a Windows app. Your network map is kept on that laptop, and only the facts a check needs are sent to Atyantra, with identifying values replaced."
      >
        <Reveal delay={150} className="grid max-w-4xl gap-6 sm:grid-cols-2">
          <div className="rounded-2xl border border-ink/15 bg-white/55 p-6 backdrop-blur-md">
            <h3 className={`text-ink ${H3}`}>A log of what was sent</h3>
            <p className={`mt-2 text-ink/75 ${BODY}`}>
              The app will show you everything it sent to Atyantra, so you can check for yourself.
            </p>
            <div className="mt-4">
              <StatusNote>Planned for the desktop app</StatusNote>
            </div>
          </div>
          <div className="rounded-2xl border border-ink/15 bg-white/55 p-6 backdrop-blur-md">
            <h3 className={`text-ink ${H3}`}>Read-only</h3>
            <p className={`mt-2 text-ink/75 ${BODY}`}>
              jNI looks at your router, switches and access points. It does not change them.
            </p>
          </div>
        </Reveal>
      </Section>

      <CtaBand
        title="Be first to try jNI in your office."
        lede="Early access is a waiting list. Nothing is sold and no payment is taken. When the first version opens, we will write to you."
        primary={{ label: "Join early access", href: "/contact?topic=early-smb" }}
      />
    </>
  );
}

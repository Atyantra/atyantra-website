import type { Metadata } from "next";
import { pageMetadata } from "@/lib/meta";
import { LegalPage } from "@/components/LegalPage";
import { company } from "@/content/site";

export const metadata: Metadata = pageMetadata({ title: "Privacy notice", description: "What Atyantra collects through this website, why, and what you can ask us to do with it.", path: "/privacy" });

// DRAFT: written to match what the site actually collects. Needs the
// founder's legal review before launch.
export default function PrivacyPage() {
  return (
    <LegalPage
      label="Legal"
      title="Privacy notice"
      updated="December 15, 2026"
      intro={`This notice covers the atyantra.com website, run by ${company.legalName}. It says what we collect through the site, why, and what you can ask us to do with it. It does not cover the jNI product, which will have its own terms when it launches.`}
      sections={[
        {
          h: "What we collect",
          ul: [
            "When you use the contact flow: the topic you choose, the options you click, your email address and any message you add.",
            "When you email us directly: your email address and what you write.",
            "Standard request data our hosting provider records to run and protect the site, such as IP address and browser type.",
          ],
          p: ["We do not use advertising or tracking cookies on this site."],
        },
        {
          h: "Why we use it",
          ul: [
            "To reply to you.",
            "To keep the early-access list and write to you when jNI opens to early users.",
            "To keep the site running and secure.",
          ],
          p: ["We do not sell your information, and we do not use it for advertising."],
        },
        {
          h: "Who processes it for us",
          p: [
            "The site is hosted by Vercel. Contact-flow submissions are delivered to our inbox by an email delivery provider. Both process data on our behalf only to provide those services.",
          ],
        },
        {
          h: "How long we keep it",
          p: [
            "We keep contact messages and the early-access list for as long as they are useful for the purpose you gave them to us, and delete them when you ask.",
          ],
        },
        {
          h: "Your choices",
          p: [
            `You can ask us to show, correct or delete what we hold about you, or to take you off the early-access list, by emailing ${company.email.sales}.`,
          ],
        },
        {
          h: "Changes",
          p: ["If this notice changes, we will update the date at the top of this page."],
        },
      ]}
    />
  );
}

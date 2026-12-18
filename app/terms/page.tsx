import type { Metadata } from "next";
import { pageMetadata } from "@/lib/meta";
import { LegalPage } from "@/components/LegalPage";
import { company } from "@/content/site";

export const metadata: Metadata = pageMetadata({ title: "Terms of use", description: "Terms for using the atyantra.com website.", path: "/terms" });

// DRAFT: site terms of use only. Needs the founder's legal review before launch.
export default function TermsPage() {
  return (
    <LegalPage
      label="Legal"
      title="Terms of use"
      updated="December 15, 2026"
      intro={`These terms cover your use of the atyantra.com website, run by ${company.legalName}. They do not cover the jNI product, which will have its own terms when it launches.`}
      sections={[
        {
          h: "Information on this site",
          p: [
            "jNI is pre-launch. We describe what exists today and label what is planned. Plans can change, and nothing on this site is an offer or a promise of a feature, date or price.",
          ],
        },
        {
          h: "Early access",
          p: [
            "Joining early access puts you on a waiting list. It is not a purchase and creates no obligation on either side.",
          ],
        },
        {
          h: "Using the site",
          p: [
            "Please do not misuse the site, for example by trying to disrupt it, gain unauthorised access, or send automated submissions.",
          ],
        },
        {
          h: "Names and content",
          p: [
            "Atyantra, jNI and the content of this site belong to us. Please ask before reusing them.",
          ],
        },
        {
          h: "Liability",
          p: [
            "The site is provided as is. To the extent the law allows, we are not liable for losses arising from its use.",
          ],
        },
        {
          h: "Contact",
          p: [`Questions about these terms: ${company.email.sales}.`],
        },
      ]}
    />
  );
}

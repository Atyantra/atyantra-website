import type { Metadata } from "next";
import { pageMetadata } from "@/lib/meta";
import { Suspense } from "react";
import { GuidedContact } from "@/components/GuidedContact";
import { CHIP, CONTAINER } from "@/lib/ui";

const description =
  "Join jNI early access, talk to us about an enterprise pilot or network consulting. A few clicks and your email.";

export const metadata: Metadata = pageMetadata({ title: "Contact", description, path: "/contact" });

export default function ContactPage() {
  return (
    <section className="min-h-[90svh] pt-36 pb-24 md:pt-44">
      <div className={CONTAINER}>
        <span className={`${CHIP} mb-10`}>Contact</span>
        <Suspense
          fallback={
            <p className="max-w-[62ch] text-ink/80">
              Loading… You can also email{" "}
              <a className="underline" href="mailto:sales@atyantra.io">
                sales@atyantra.io
              </a>
              .
            </p>
          }
        >
          <GuidedContact />
        </Suspense>
      </div>
    </section>
  );
}

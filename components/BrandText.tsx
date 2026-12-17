import { Fragment } from "react";

/**
 * Renders text that may sit inside an uppercase label, keeping "jNI" in its
 * brand casing (lowercase j) instead of letting text-transform capitalise the j.
 */
export function BrandText({ text }: { text: string }) {
  const parts = text.split(/(jNI)/);
  return (
    <>
      {parts.map((p, i) =>
        p === "jNI" ? (
          <span key={i} className="normal-case" translate="no">
            jNI
          </span>
        ) : (
          <Fragment key={i}>{p}</Fragment>
        ),
      )}
    </>
  );
}

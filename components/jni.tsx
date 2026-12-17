import { Reveal } from "./Reveal";
import { BrandText } from "./BrandText";
import {
  jniFlow,
  labelMeaning,
  legacyFlow,
  sampleFindings,
  sampleSteps,
  status,
  type Label,
} from "@/content/jni";
import { BODY, H3, LABEL } from "@/lib/ui";

const FLOW = `${LABEL}`;

/** Old way vs jNI, ending at "cause and evidence" (never "action"). */
export function FlowCompare() {
  const cols = [
    { key: "legacy", title: "Without jNI", steps: legacyFlow, legacy: true },
    { key: "jni", title: "With jNI", steps: jniFlow, legacy: false },
  ];
  return (
    <Reveal delay={150}>
      <div className="grid max-w-4xl gap-10 sm:grid-cols-2 sm:gap-8">
        {cols.map((col) => (
          <div key={col.key} className={col.legacy ? "rounded-2xl border border-ink/10 bg-white p-6" : "rounded-2xl bg-ink p-6 text-inkfg"}>
            <h3
              className={`${FLOW} border-b pb-3 ${
                col.legacy ? "border-ink/30 text-ink/70" : "border-inkfg/30 text-inkfg"
              }`}
            >
              <BrandText text={col.title} />
            </h3>
            <ol className="mt-6 flex flex-col items-stretch">
              {col.steps.map((step, i) => (
                <li key={step} className="flex flex-col items-center">
                  <span
                    className={`w-full rounded-lg px-5 py-4 text-center text-[clamp(14px,1.2vw,16px)] ${
                      col.legacy
                        ? "border border-ink/15 text-ink/70"
                        : "border border-inkfg/40 bg-inkfg/10 font-medium text-inkfg"
                    }`}
                  >
                    {step}
                  </span>
                  {i < col.steps.length - 1 && (
                    <span
                      aria-hidden="true"
                      className={`py-2 text-lg leading-none ${col.legacy ? "text-ink/40" : "text-inkfg"}`}
                    >
                      ↓
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </Reveal>
  );
}

const LABEL_STYLE: Record<Label, string> = {
  FACT: "bg-ink text-inkfg border-ink",
  INFERENCE: "bg-white text-ink border-ink",
  UNKNOWN: "bg-transparent text-ink border-dashed border-ink/60",
  CONFLICT: "bg-white text-ink border-ink [background-image:repeating-linear-gradient(135deg,transparent_0_4px,rgb(11_14_20/0.12)_4px_6px)]",
};

export function FindingLabel({ label }: { label: Label }) {
  return (
    <span
      className={`inline-block w-[96px] shrink-0 rounded-[3px] border px-2 py-1 text-center font-mono text-[11px] font-medium leading-4 tracking-[0.06em] ${LABEL_STYLE[label]}`}
    >
      {label}
    </span>
  );
}

export function LabelLegend() {
  return (
    <dl className="grid max-w-4xl gap-4 sm:grid-cols-2">
      {(Object.keys(labelMeaning) as Label[]).map((l) => (
        <div key={l} className="flex items-center gap-4">
          <dt>
            <FindingLabel label={l} />
          </dt>
          <dd className={`text-ink/75 ${BODY}`}>{labelMeaning[l]}</dd>
        </div>
      ))}
    </dl>
  );
}

/** A sample investigation report on a clearly fictional network. */
export function SampleFinding() {
  return (
    <Reveal delay={150} className="max-w-4xl">
      <figure className="overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-[0_8px_24px_rgb(0_0_0/0.06)]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/10 px-6 py-4">
          <p className={`${LABEL} text-ink/70`}>Example investigation</p>
          <p className={`${LABEL} text-ink/70`}>Fictional office network</p>
        </div>
        <div className="px-6 py-6">
          <p className={`${LABEL} text-ink/65`}>Symptom</p>
          <p className="mt-1 text-[clamp(17px,1.6vw,20px)] text-ink">“The internet is down.”</p>

          <p className={`mt-6 ${LABEL} text-ink/65`}>Most likely cause</p>
          <p className="mt-1 max-w-[62ch] text-[clamp(17px,1.6vw,20px)] text-ink">
            I checked the router. The internet link is fine. This laptop was given a DNS server,
            10.0.0.53, that is not answering, so websites cannot be found by name.
          </p>

          <ul className="mt-6 divide-y divide-ink/10 border-y border-ink/10">
            {sampleFindings.map((f) => (
              <li key={f.text} className="flex flex-col gap-3 py-4 sm:flex-row sm:items-start sm:gap-5">
                <FindingLabel label={f.label} />
                <div className="flex-1">
                  <p className={`text-ink ${BODY}`}>{f.text}</p>
                  <p className="mt-1 text-[13px] text-ink/65">
                    Source: {f.source}
                    {f.age !== "—" && <> · {f.age}</>}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <p className={`mt-6 ${LABEL} text-ink/65`}>Steps for you</p>
          <ol className={`mt-2 list-decimal space-y-1.5 pl-5 text-ink/85 ${BODY}`}>
            {sampleSteps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
        </div>
        <figcaption className="border-t border-ink/10 bg-ink/[0.03] px-6 py-3 text-[13px] text-ink/70">
          Illustration only. The network, addresses and findings are made up to show the format.
        </figcaption>
      </figure>
    </Reveal>
  );
}

export function StatusList() {
  return (
    <div className="grid gap-px overflow-hidden rounded-2xl border border-ink/10 bg-ink/10 sm:grid-cols-2">
      {status.map((s) => (
        <div key={s.state} className="bg-white/80 p-7">
          <h3 className={`text-ink ${H3}`}>{s.state}</h3>
          <ul className={`mt-3 space-y-2 text-ink/75 ${BODY}`}>
            {s.items.map((i) => (
              <li key={i} className="flex gap-2">
                <span aria-hidden="true" className="mt-[10px] h-1 w-1 shrink-0 bg-ink/60" />
                {i}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

/**
 * The rich moment: a compact investigation report, set like a printout.
 * Same fictional network as SampleFinding, and it says so.
 */
export function MiniReport({ count = 3 }: { count?: number }) {
  const picks = [sampleFindings[1], sampleFindings[2], sampleFindings[4]].slice(0, count);
  return (
    <figure className="overflow-hidden rounded-xl border border-ink/10 bg-white text-ink shadow-[0_8px_24px_rgb(0_0_0/0.08)]">
      <div className="flex items-center justify-between gap-4 border-b border-dashed border-ink/20 px-5 py-3 font-mono text-[12px] leading-4 text-ink/60">
        <span>Investigation 0142</span>
        <span>Read-only · 6 checks</span>
      </div>
      <div className="px-5 pt-4">
        <p className="font-mono text-[12px] leading-4 text-ink/60">Symptom</p>
        <p className="mt-1 text-[15px] font-medium">“The internet is down.”</p>
        <p className="mt-4 font-mono text-[12px] leading-4 text-ink/60">Most likely cause</p>
        <p className="mt-1 border-l-2 border-accent pl-3 text-[14px] leading-5 text-ink">
          This laptop was given a DNS server that does not answer. The internet link is fine.
        </p>
      </div>
      <ul className="mt-4 space-y-3 border-t border-ink/10 px-5 py-4">
        {picks.map((f) => (
          <li key={f.text} className="flex items-start gap-3">
            <FindingLabel label={f.label} />
            <p className="text-[13px] leading-5 text-ink/70">{f.text}</p>
          </li>
        ))}
      </ul>
      <figcaption className="border-t border-ink/10 px-5 py-3 font-mono text-[12px] leading-4 text-ink/60">
        Illustration · fictional network
      </figcaption>
    </figure>
  );
}

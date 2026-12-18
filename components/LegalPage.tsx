import { BODY, CONTAINER, H1, H3 } from "@/lib/ui";

export type LegalSection = { h: string; p?: string[]; ul?: string[] };

export function LegalPage({
  label,
  title,
  updated,
  intro,
  sections,
}: {
  label: string;
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
}) {
  return (
    <section className="pt-36 pb-24 md:pt-44">
      <div className={CONTAINER}>
        <p className="text-[15px] font-medium text-accent">{label}</p>
        <h1 className={`mt-5 max-w-3xl text-ink ${H1}`}>{title}</h1>
        <p className="mt-4 text-[14px] text-ink/70">Last updated {updated}</p>
        <p className={`mt-8 max-w-[68ch] text-ink/80 ${BODY}`}>{intro}</p>
        <div className="mt-12 max-w-[68ch] border-t border-ink/15">
          {sections.map((s, i) => (
            <section key={s.h} className="border-b border-ink/15 py-8">
              <h2 className={`text-ink ${H3}`}>
                <span className="mr-3 font-mono text-ink/60">{String(i + 1).padStart(2, "0")}</span>
                {s.h}
              </h2>
              {s.p?.map((t) => (
                <p key={t} className={`mt-3 text-ink/75 ${BODY}`}>
                  {t}
                </p>
              ))}
              {s.ul && (
                <ul className={`mt-3 list-disc space-y-2 pl-5 text-ink/75 ${BODY}`}>
                  {s.ul.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}

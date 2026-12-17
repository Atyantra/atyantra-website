"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { BrandText } from "./BrandText";
import { formatSubmission, isEmail, MAX_MESSAGE, topics, type Topic } from "@/lib/contact";
import { company } from "@/content/site";
import { BODY, BTN_PRIMARY, BTN_SECONDARY, FOCUS, H2 } from "@/lib/ui";

type Status = "idle" | "sending" | "done" | "fallback";

const CARD = `group flex w-full flex-col items-start rounded-xl border p-6 text-left transition-[transform,background-color,border-color] duration-150 ease-[var(--ease-out)] active:scale-[0.99] ${FOCUS}`;
const CHOICE = `rounded-[10px] border px-5 py-3 text-left transition-colors duration-200 ${BODY} ${FOCUS}`;

function chipClass(selected: boolean) {
  return selected
    ? "border-ink bg-ink text-inkfg"
    : "border-ink/15 bg-white text-ink hover:border-ink/30";
}

export function GuidedContact() {
  const params = useSearchParams();
  const initial = topics.find((t) => t.id === params.get("topic")) ?? null;

  const [topic, setTopic] = useState<Topic | null>(initial);
  const [step, setStep] = useState(0); // index into topic.questions; === length means final step
  const [answers, setAnswers] = useState<Record<string, string[]>>({});
  const [showMessage, setShowMessage] = useState(false);
  const [message, setMessage] = useState("");
  const [email, setEmail] = useState("");
  const [emailTouched, setEmailTouched] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const firstRender = useRef(true);

  // Move focus to each new step's heading so keyboard and screen-reader users follow along.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    headingRef.current?.focus();
  }, [topic, step, status]);

  const total = topic ? topic.questions.length + 2 : 0; // topic + questions + final
  const position = topic ? step + 2 : 1;
  const question = topic && step < topic.questions.length ? topic.questions[step] : null;

  function chooseTopic(t: Topic) {
    if (t.id !== topic?.id) setAnswers({});
    setTopic(t);
    setStep(0);
  }

  function pick(optionValue: string) {
    if (!question) return;
    if (question.multi) {
      const current = answers[question.id] ?? [];
      const next = current.includes(optionValue)
        ? current.filter((v) => v !== optionValue)
        : [...current, optionValue];
      setAnswers({ ...answers, [question.id]: next });
    } else {
      setAnswers({ ...answers, [question.id]: [optionValue] });
      window.setTimeout(() => setStep((s) => s + 1), 180);
    }
  }

  function back() {
    if (!topic) return;
    if (step === 0) setTopic(null);
    else setStep(step - 1);
  }

  const emailOk = isEmail(email.trim());

  async function send() {
    if (!topic || !emailOk) {
      setEmailTouched(true);
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic: topic.id, answers, email: email.trim(), message }),
      });
      setStatus(res.ok ? "done" : "fallback");
    } catch {
      setStatus("fallback");
    }
  }

  if (status === "done" && topic) {
    return (
      <div className="max-w-2xl" aria-live="polite">
        <p className={`text-[14px] font-medium text-ink/70`}>Sent</p>
        <h2 ref={headingRef} tabIndex={-1} className={`mt-3 text-ink outline-none ${H2}`}>
          Thank you
        </h2>
        <p className={`mt-5 text-ink/80 ${BODY}`}>{topic.done}</p>
        <Link href="/jni" className={`mt-8 ${BTN_SECONDARY}`}>
          Read more about jNI
        </Link>
      </div>
    );
  }

  if (status === "fallback" && topic) {
    const { subject, text } = formatSubmission({
      topic: topic.id,
      answers,
      email: email.trim(),
      message: message.trim() || undefined,
    });
    const href = `mailto:${company.email.sales}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
    return (
      <div className="max-w-2xl" aria-live="polite">
        <p className={`text-[14px] font-medium text-ink/70`}>Not sent yet</p>
        <h2 ref={headingRef} tabIndex={-1} className={`mt-3 text-ink outline-none ${H2}`}>
          We could not send this from the site.
        </h2>
        <p className={`mt-5 text-ink/80 ${BODY}`}>
          Your answers are ready in an email to {company.email.sales}. Open it and press send.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={href} className={BTN_PRIMARY}>
            Open email
          </a>
          <button type="button" onClick={() => setStatus("idle")} className={BTN_SECONDARY}>
            Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl">
      {/* Progress */}
      <div className="mb-8 flex items-center gap-4">
        {topic && (
          <button
            type="button"
            onClick={back}
            className={`rounded-lg border border-ink/15 bg-white px-3 py-1.5 text-[13px] text-ink/80 hover:text-ink ${FOCUS}`}
          >
            ← Back
          </button>
        )}
        <p className={`text-[14px] font-medium text-ink/70`}>
          {topic ? `Step ${position} of ${total}` : "Step 1"}
        </p>
        {topic && (
          <div aria-hidden="true" className="flex flex-1 gap-1.5">
            {Array.from({ length: total }, (_, i) => (
              <span
                key={i}
                className={`h-[3px] flex-1 rounded-[2px] ${i < position ? "bg-ink" : "bg-ink/15"}`}
              />
            ))}
          </div>
        )}
      </div>

      {!topic && (
        <fieldset>
          <legend className="contents">
            <h2 ref={headingRef} tabIndex={-1} className={`text-ink outline-none ${H2}`}>
              What brings you here?
            </h2>
          </legend>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {topics.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => chooseTopic(t)}
                className={`${CARD} border-ink/10 bg-white text-ink hover:border-ink/30`}
              >
                <span className={`text-[14px] font-medium text-ink/70`}><BrandText text={t.hint} /></span>
                <span className="mt-2 text-[clamp(18px,1.8vw,22px)] leading-snug">{t.title}</span>
              </button>
            ))}
          </div>
          <p className={`mt-8 text-ink/70 ${BODY}`}>
            Reporting a security issue?{" "}
            <Link href="/security#report" className={`underline underline-offset-4 hover:text-ink ${FOCUS}`}>
              Email the security team
            </Link>
            .
          </p>
        </fieldset>
      )}

      {topic && question && (
        <fieldset key={question.id}>
          <legend className="contents">
            <p className={`text-[14px] font-medium text-ink/70`}><BrandText text={topic.title} /></p>
            <h2 ref={headingRef} tabIndex={-1} className={`mt-3 text-ink outline-none ${H2}`}>
              {question.prompt}
            </h2>
          </legend>
          {question.multi && <p className={`mt-3 text-ink/70 ${BODY}`}>Pick any that apply.</p>}
          <div className="mt-8 flex flex-wrap gap-3">
            {question.options.map((o) => {
              const selected = (answers[question.id] ?? []).includes(o);
              return (
                <button
                  key={o}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => pick(o)}
                  className={`${CHOICE} ${chipClass(selected)}`}
                >
                  {question.multi && (
                    <span aria-hidden="true" className="mr-2 inline-block w-3">
                      {selected ? "✓" : "+"}
                    </span>
                  )}
                  {o}
                </button>
              );
            })}
          </div>
          {question.multi && (
            <button
              type="button"
              disabled={!(answers[question.id]?.length)}
              onClick={() => setStep(step + 1)}
              className={`mt-10 ${BTN_PRIMARY}`}
            >
              Continue
            </button>
          )}
        </fieldset>
      )}

      {topic && !question && (
        <form
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            void send();
          }}
        >
          <p className={`text-[14px] font-medium text-ink/70`}><BrandText text={topic.title} /></p>
          <h2 ref={headingRef} tabIndex={-1} className={`mt-3 text-ink outline-none ${H2}`}>
            Where should we reply?
          </h2>

          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Your answers">
            {topic.questions.map((q, i) => (
              <li key={q.id}>
                <button
                  type="button"
                  onClick={() => setStep(i)}
                  className={`rounded-lg border border-ink/15 bg-white px-3 py-1.5 text-[13px] text-ink/80 hover:border-ink/30 ${FOCUS}`}
                  aria-label={`Change answer to: ${q.prompt}`}
                >
                  {(answers[q.id] ?? []).join(", ")}
                </button>
              </li>
            ))}
          </ul>

          <div className="mt-8">
            {!showMessage ? (
              <button
                type="button"
                onClick={() => setShowMessage(true)}
                className={`rounded-[10px] border border-dashed border-ink/30 px-4 py-2 text-ink/80 hover:border-ink/60 hover:text-ink ${BODY} ${FOCUS}`}
              >
                + Add a message (optional)
              </button>
            ) : (
              <div>
                <label htmlFor="contact-message" className={`text-[14px] font-medium text-ink/70`}>
                  Message (optional)
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  autoComplete="off"
                  autoFocus
                  rows={4}
                  maxLength={MAX_MESSAGE}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className={`mt-2 w-full rounded-[10px] border border-ink/15 bg-white px-4 py-3 text-ink ${BODY} ${FOCUS}`}
                />
              </div>
            )}
          </div>

          <div className="mt-8">
            <label htmlFor="contact-email" className={`text-[14px] font-medium text-ink/70`}>
              Work email
            </label>
            <div className="mt-2 flex flex-col gap-3 sm:flex-row">
              <input
                id="contact-email"
                name="email"
                type="email"
                spellCheck={false}
                inputMode="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onBlur={() => setEmailTouched(true)}
                aria-invalid={emailTouched && !emailOk}
                aria-describedby="contact-email-help"
                placeholder="you@company.com"
                className={`min-w-0 flex-1 rounded-[10px] border border-ink/15 bg-white px-4 py-3 text-ink placeholder:text-ink/50 ${BODY} ${FOCUS}`}
              />
              <button type="submit" disabled={status === "sending"} className={BTN_PRIMARY}>
                {status === "sending" ? "Sending…" : "Send"}
              </button>
            </div>
            <p id="contact-email-help" className={`mt-3 text-[13px] ${emailTouched && !emailOk ? "text-red-700" : "text-ink/65"}`}>
              {emailTouched && !emailOk
                ? "Enter an email address like you@company.com."
                : (
                  <>
                    We use it only to reply. See the{" "}
                    <Link href="/privacy" className={`underline underline-offset-4 ${FOCUS}`}>
                      privacy notice
                    </Link>
                    .
                  </>
                )}
            </p>
          </div>
        </form>
      )}
    </div>
  );
}

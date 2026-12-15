// Guided contact flow: topics, their click-only questions, and the validation
// shared by the browser and the /api/contact route.

export type Question = {
  id: string;
  prompt: string;
  options: string[];
  multi?: boolean;
};

export type Topic = {
  id: string;
  title: string;
  hint: string;
  questions: Question[];
  done: string;
};

const EARLY_DONE =
  "You are on the early-access list. When the first version opens, we will write to you. Nothing is sold and no payment is taken.";

export const topics: Topic[] = [
  {
    id: "early-smb",
    title: "Early access for my office",
    hint: "Small and medium business",
    done: EARLY_DONE,
    questions: [
      {
        id: "size",
        prompt: "How many devices are on your network?",
        options: ["Up to 25", "25 to 100", "100 to 500", "Not sure"],
      },
      {
        id: "role",
        prompt: "Which describes you best?",
        options: ["Office owner", "Office IT admin", "Technician", "Managed-service provider"],
      },
      {
        id: "pain",
        prompt: "What goes wrong most often?",
        multi: true,
        options: ["Internet down or slow", "Wi-Fi", "Printers", "Something else"],
      },
    ],
  },
  {
    id: "early-enterprise",
    title: "Early access for my organisation",
    hint: "Enterprise",
    done: EARLY_DONE,
    questions: [
      {
        id: "sites",
        prompt: "How many sites does your network span?",
        options: ["1 to 5", "6 to 25", "26 to 100", "More than 100"],
      },
      {
        id: "focus",
        prompt: "What would you want jNI to look at first?",
        multi: true,
        options: ["Routing and BGP", "Wireless", "Access", "Not sure yet"],
      },
    ],
  },
  {
    id: "pilot",
    title: "An enterprise pilot",
    hint: "Trial jNI on your network",
    done: "Thanks. We will reply to talk through a pilot and what success would look like for your team.",
    questions: [
      {
        id: "sites",
        prompt: "How many sites does your network span?",
        options: ["1 to 5", "6 to 25", "26 to 100", "More than 100"],
      },
      {
        id: "focus",
        prompt: "Where would a pilot start?",
        multi: true,
        options: ["Routing and BGP", "Wireless", "Access", "Not sure yet"],
      },
      {
        id: "timing",
        prompt: "How soon is your team looking?",
        options: ["In the next few months", "Later", "Just exploring"],
      },
    ],
  },
  {
    id: "consulting",
    title: "Network consulting",
    hint: "Advice on a commercial network",
    done: "Thanks. We will reply to learn more about your network.",
    questions: [
      {
        id: "need",
        prompt: "What do you need help with?",
        multi: true,
        options: ["Design", "Review", "Troubleshooting", "Migration", "Not sure yet"],
      },
      {
        id: "scale",
        prompt: "How big is the network?",
        options: ["One site", "2 to 10 sites", "More than 10 sites"],
      },
    ],
  },
  {
    id: "other",
    title: "Something else",
    hint: "Partnerships, press, anything",
    done: "Thanks. We will reply.",
    questions: [
      {
        id: "about",
        prompt: "What is it about?",
        options: ["Partnership", "Press", "Careers", "Something else"],
      },
    ],
  },
];

export const MAX_MESSAGE = 1500;

export type Submission = {
  topic: string;
  answers: Record<string, string[]>;
  email: string;
  message?: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isEmail(value: string) {
  return value.length <= 254 && EMAIL_RE.test(value);
}

/** Returns a clean submission, or null if anything is off-script. */
export function parseSubmission(input: unknown): Submission | null {
  if (!input || typeof input !== "object") return null;
  const raw = input as Record<string, unknown>;
  const topic = topics.find((t) => t.id === raw.topic);
  if (!topic) return null;

  const email = typeof raw.email === "string" ? raw.email.trim() : "";
  if (!isEmail(email)) return null;

  const message =
    typeof raw.message === "string" ? raw.message.trim().slice(0, MAX_MESSAGE) : undefined;

  const rawAnswers =
    raw.answers && typeof raw.answers === "object" ? (raw.answers as Record<string, unknown>) : {};
  const answers: Record<string, string[]> = {};
  for (const q of topic.questions) {
    const value = rawAnswers[q.id];
    if (!Array.isArray(value) || value.length === 0) return null;
    if (!value.every((v) => typeof v === "string" && q.options.includes(v))) return null;
    if (!q.multi && value.length > 1) return null;
    answers[q.id] = [...new Set(value as string[])];
  }

  return { topic: topic.id, answers, email, message: message || undefined };
}

/** Plain-text summary used for the email body. */
export function formatSubmission(s: Submission) {
  const topic = topics.find((t) => t.id === s.topic)!;
  const lines = [`Topic: ${topic.title} (${topic.hint})`, `Email: ${s.email}`, ""];
  for (const q of topic.questions) lines.push(`${q.prompt}\n  ${s.answers[q.id].join(", ")}`);
  if (s.message) lines.push("", "Message:", s.message);
  return { subject: `[atyantra.com] ${topic.title}`, text: lines.join("\n") };
}

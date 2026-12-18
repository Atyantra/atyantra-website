// jNI product copy. Every claim here was checked against the rework brief's
// claims table (docs/rework-2026-12.md, section 6): built things are stated
// plainly, planned things say "planned" and carry no date.

export const rules = [
  {
    title: "Read-only",
    body: "jNI looks at devices. It does not change them. In version 1, every fix is a step a person performs.",
  },
  {
    title: "Outbound only",
    body: "The software on your site connects out over a signed connection. No inbound ports are opened.",
  },
  {
    title: "Only what a step needs leaves the site",
    body: "Each check sends only the facts it needs, with identifying values replaced before they leave.",
  },
  {
    title: "Fixed rules decide, the AI explains",
    body: "Deterministic logic decides what is allowed. The AI chooses the next check and writes the explanation.",
  },
  {
    title: "Each customer is kept separate",
    body: "Every customer's data is separated at the database level.",
  },
];

export const howItWorks = [
  {
    title: "Describe the symptom",
    body: "Type or pick what you see: “the internet is down”, “the printer is unreachable”.",
  },
  {
    title: "jNI runs read-only checks",
    body: "Software on your network collects facts from devices. It never changes anything.",
  },
  {
    title: "The platform reasons over the facts",
    body: "Fixed rules decide what is allowed. The AI picks the next check until the cause is clear, or until it is clear the cause cannot be found yet.",
  },
  {
    title: "You get the cause, the evidence and the steps",
    body: "Each finding is labelled, with its source and how old it is, followed by numbered steps a person can follow.",
  },
];

export const legacyFlow = [
  "Symptom",
  "Phone call or ticket",
  "Wait for an engineer",
  "Commands run by hand",
  "Reasoning from memory",
  "Cause, if found",
];

export const jniFlow = [
  "Symptom",
  "Read-only checks",
  "Reasoning over facts",
  "Cause and evidence",
];

export type Label = "FACT" | "INFERENCE" | "UNKNOWN" | "CONFLICT";

export const labelMeaning: Record<Label, string> = {
  FACT: "Observed directly on a device",
  INFERENCE: "Reasoned from facts",
  UNKNOWN: "Not collected, or could not be",
  CONFLICT: "Two sources disagree",
};

// Fictional network. Addresses are from private and documentation ranges.
export const sampleFindings: {
  label: Label;
  text: string;
  source: string;
  age: string;
}[] = [
  {
    label: "FACT",
    text: "The router’s internet link is up. Its gateway, 198.51.100.1, answers.",
    source: "Router, interface status and ping",
    age: "40 s ago",
  },
  {
    label: "FACT",
    text: "This laptop was given 10.0.0.53 as its DNS server. That address does not answer name lookups.",
    source: "Laptop DHCP lease and DNS query test",
    age: "35 s ago",
  },
  {
    label: "INFERENCE",
    text: "Websites fail because names cannot be looked up, not because the internet link is down.",
    source: "Reasoned from the two facts above",
    age: "—",
  },
  {
    label: "CONFLICT",
    text: "The router’s settings name a different DNS server, 192.0.2.53, from the one handed to the laptop.",
    source: "Router DHCP settings vs. laptop lease",
    age: "40 s ago",
  },
  {
    label: "UNKNOWN",
    text: "Why 10.0.0.53 stopped answering. That device could not be reached for checks.",
    source: "Not collected",
    age: "—",
  },
];

export const sampleSteps = [
  "Check that the device at 10.0.0.53 is switched on and connected.",
  "Find out which device handed this laptop 10.0.0.53; the router’s settings name a different server.",
  "Reconnect this laptop to Wi-Fi and try a website again.",
];

export const status: { state: string; items: string[] }[] = [
  {
    state: "Built",
    items: [
      "A laptop runs read-only checks, asks the platform, and returns a report with labelled findings. Tested end to end on a healthy network; tests on real faults are next.",
      "Finding the cause of internet, DNS, DHCP, address-conflict, printer and Wi-Fi faults. Being tested.",
      "A web portal with sign-in, two-step verification and a list of investigations. Early.",
      "Drivers for MikroTik and Cisco IOS devices.",
    ],
  },
  {
    state: "In progress",
    items: ["Reading Wi-Fi controllers: TP-Link Omada and Ubiquiti UniFi."],
  },
  {
    state: "Planned",
    items: [
      "A Windows desktop app for small and medium offices.",
      "An enterprise collector, routing and BGP analysis, and links to ticket tools.",
    ],
  },
  {
    state: "Later, opt-in",
    items: [
      "Guided fixes first. jNI-performed fixes later, only with your approval, for small and managed-service customers.",
    ],
  },
];

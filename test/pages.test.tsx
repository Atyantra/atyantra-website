import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import Home, * as homeMod from "@/app/page";
import Jni, * as jniMod from "@/app/jni/page";
import How, * as howMod from "@/app/jni/how-it-works/page";
import About, * as aboutMod from "@/app/about/page";
import Smb, * as smbMod from "@/app/jni/small-business/page";
import Ent, * as entMod from "@/app/jni/enterprise/page";
import Services, * as servicesMod from "@/app/services/page";
import Security, * as securityMod from "@/app/security/page";
import Privacy, * as privacyMod from "@/app/privacy/page";
import Terms, * as termsMod from "@/app/terms/page";
import NotFound from "@/app/not-found";
import sitemap from "@/app/sitemap";

const pages = [
  { name: "home", C: Home, m: homeMod, h1: /our first is jNI/i },
  { name: "jni", C: Jni, m: jniMod, h1: /why the network is broken/i },
  { name: "how-it-works", C: How, m: howMod, h1: /symptom to root cause/i },
  { name: "about", C: About, m: aboutMod, h1: /keep networks running/i },
  { name: "smb", C: Smb, m: smbMod, h1: /why is the internet down/i },
  { name: "enterprise", C: Ent, m: entMod, h1: /multi-site networks/i },
  { name: "services", C: Services, m: servicesMod, h1: /network consulting/i },
  { name: "security", C: Security, m: securityMod, h1: /read-only by default/i },
  { name: "privacy", C: Privacy, m: privacyMod, h1: /privacy notice/i },
  { name: "terms", C: Terms, m: termsMod, h1: /terms of use/i },
];

describe("pages", () => {
  for (const { name, C, m, h1 } of pages) {
    it(`${name}: one h1, own canonical`, () => {
      render(<C />);
      const headings = screen.getAllByRole("heading", { level: 1 });
      expect(headings).toHaveLength(1);
      expect(headings[0]).toHaveTextContent(h1);
      expect(m.metadata.alternates?.canonical).toBeTruthy();
    });
  }

  it("canonicals are unique", () => {
    const c = pages.map((p) => p.m.metadata.alternates?.canonical);
    expect(new Set(c).size).toBe(c.length);
  });

  it("sample finding shows all four labels and says it is fictional", () => {
    render(<How />);
    for (const l of ["FACT", "INFERENCE", "UNKNOWN", "CONFLICT"]) {
      expect(screen.getAllByText(l).length).toBeGreaterThan(0);
    }
    expect(screen.getByText(/made up to show the format/i)).toBeInTheDocument();
  });

  it("small business and enterprise each state their own problem", () => {
    render(<Smb />);
    expect(screen.getByRole("heading", { level: 2, name: /networks nobody is watching/i })).toBeInTheDocument();
    render(<Ent />);
    expect(screen.getByRole("heading", { level: 2, name: /cause easier to find/i })).toBeInTheDocument();
  });

  it("404 page renders", () => {
    render(<NotFound />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/does not exist/i);
  });

  it("sitemap lists every page on atyantra.com", () => {
    const urls = sitemap().map((e) => e.url);
    expect(urls).toContain("https://atyantra.com");
    expect(urls).toContain("https://atyantra.com/jni/enterprise");
    expect(urls).toContain("https://atyantra.com/about");
    expect(urls).toContain("https://atyantra.com/jni/how-it-works");
    expect(urls.every((u) => u.startsWith("https://atyantra.com"))).toBe(true);
  });
});

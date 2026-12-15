import { afterEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

let topicParam: string | null = null;
vi.mock("next/navigation", () => ({
  useSearchParams: () => new URLSearchParams(topicParam ? { topic: topicParam } : {}),
}));

import { GuidedContact } from "@/components/GuidedContact";

afterEach(() => {
  topicParam = null;
  vi.restoreAllMocks();
});

describe("GuidedContact", () => {
  it("walks the small-business path by clicks, then sends", async () => {
    const fetchMock = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValue(new Response(JSON.stringify({ ok: true }), { status: 200 }));
    const user = userEvent.setup();
    render(<GuidedContact />);

    await user.click(screen.getByRole("button", { name: /early access for my office/i }));
    await user.click(await screen.findByRole("button", { name: "Up to 25" }));
    await user.click(await screen.findByRole("button", { name: "Office owner" }));
    await user.click(await screen.findByRole("button", { name: /Wi-Fi/ }));
    await user.click(screen.getByRole("button", { name: "Continue" }));

    await user.type(await screen.findByLabelText(/work email/i), "owner@example.com");
    await user.click(screen.getByRole("button", { name: "Send" }));

    expect(await screen.findByText("Thank you.")).toBeInTheDocument();
    const body = JSON.parse(fetchMock.mock.calls[0][1]!.body as string);
    expect(body).toMatchObject({
      topic: "early-smb",
      email: "owner@example.com",
      answers: { size: ["Up to 25"], role: ["Office owner"], pain: ["Wi-Fi"] },
    });
  });

  it("starts at the topic from the URL and offers an email fallback when delivery is down", async () => {
    topicParam = "consulting";
    vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response("{}", { status: 503 }));
    const user = userEvent.setup();
    render(<GuidedContact />);

    await user.click(screen.getByRole("button", { name: /Design/ }));
    await user.click(screen.getByRole("button", { name: "Continue" }));
    await user.click(await screen.findByRole("button", { name: "One site" }));
    await user.click(await screen.findByRole("button", { name: /add a message/i }));
    await user.type(screen.getByLabelText(/message/i), "Two floors, one ISP.");
    await user.type(screen.getByLabelText(/work email/i), "it@example.com");
    await user.click(screen.getByRole("button", { name: "Send" }));

    const link = await screen.findByRole("link", { name: "Open email" });
    expect(link.getAttribute("href")).toMatch(/^mailto:sales@atyantra\.io\?/);
    expect(decodeURIComponent(link.getAttribute("href")!)).toContain("Two floors, one ISP.");
  });

  it("will not send without a valid email", async () => {
    topicParam = "other";
    const fetchMock = vi.spyOn(globalThis, "fetch");
    const user = userEvent.setup();
    render(<GuidedContact />);
    await user.click(screen.getByRole("button", { name: "Press" }));
    await user.type(await screen.findByLabelText(/work email/i), "nope");
    await user.click(screen.getByRole("button", { name: "Send" }));
    expect(screen.getByText(/please enter an email address/i)).toBeInTheDocument();
    expect(fetchMock).not.toHaveBeenCalled();
  });
});

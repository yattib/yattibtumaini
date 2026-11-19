import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { WhatsAppWidget } from "@/components/WhatsAppWidget";
import { StickyMobileCta } from "@/components/SiteExtras";

describe("quick contact actions", () => {
  it("asks before opening WhatsApp and offers the existing portfolio message", () => {
    render(<WhatsAppWidget />);

    expect(screen.queryByRole("link", { name: "Continue to WhatsApp" })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Open WhatsApp contact confirmation" }));

    expect(screen.getByRole("heading", { name: "Continue to WhatsApp?" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Continue to WhatsApp" })).toHaveAttribute(
      "href",
      expect.stringContaining(encodeURIComponent("Hi Yattib, I came across your portfolio and would like to discuss a project with you.")),
    );
    fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
    return waitFor(() => expect(screen.queryByRole("heading", { name: "Continue to WhatsApp?" })).not.toBeInTheDocument());
  });

  it("sends the mobile Start a project button to the project form", () => {
    Object.defineProperty(window, "scrollY", { configurable: true, value: 500 });
    render(
      <MemoryRouter initialEntries={["/"]}>
        <StickyMobileCta />
      </MemoryRouter>,
    );
    fireEvent.scroll(window);

    expect(screen.getByRole("link", { name: "Start a project" })).toHaveAttribute("href", "/form");
  });
});
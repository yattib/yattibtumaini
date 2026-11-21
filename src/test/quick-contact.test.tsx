import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { WhatsAppWidget } from "@/components/WhatsAppWidget";
import { StickyMobileCta } from "@/components/SiteExtras";

describe("quick contact actions", () => {
  it("opens WhatsApp directly with the existing portfolio message", () => {
    render(<WhatsAppWidget />);

    const whatsappLink = screen.getByRole("link", { name: "Chat with Yattib on WhatsApp" });
    expect(whatsappLink).toHaveAttribute(
      "href",
      expect.stringContaining("https://wa.me/254116608948?text="),
    );
    expect(whatsappLink).toHaveAttribute("target", "_blank");
    expect(whatsappLink).toHaveAttribute(
      "href",
      expect.stringContaining(encodeURIComponent("Hi Yattib, I came across your portfolio and would like to discuss a project with you.")),
    );
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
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
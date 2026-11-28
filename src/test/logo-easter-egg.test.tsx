import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { EasterEggLogo } from "@/components/landing/logo-easter-egg";

describe("EasterEggLogo", () => {
  it("renders the logo link", () => {
    render(<EasterEggLogo />);
    const link = screen.getByRole("link", { name: "JupyterLite Web Integration home" });
    expect(link).toBeInTheDocument();
  });

  it("does not open popup before 7 taps", () => {
    render(<EasterEggLogo />);
    const link = screen.getByRole("link", { name: "JupyterLite Web Integration home" });

    for (let i = 0; i < 6; i++) {
      fireEvent.click(link);
    }

    expect(screen.queryByText("What does JLI stand for?")).not.toBeInTheDocument();
  });

  it("opens popup on 7th tap and reveals full form", () => {
    render(<EasterEggLogo />);
    const link = screen.getByRole("link", { name: "JupyterLite Web Integration home" });

    for (let i = 0; i < 7; i++) {
      fireEvent.click(link);
    }

    expect(screen.getByText("What does JLI stand for?")).toBeInTheDocument();
    expect(screen.getByText("Jupyter")).toBeInTheDocument();
    expect(screen.getByText("Lite")).toBeInTheDocument();
    expect(screen.getAllByText(/Integration/).length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText(/or Interface \/ In-browser/)).toBeInTheDocument();

    const closeBtn = screen.getByRole("button", { name: "Got it!" });
    fireEvent.click(closeBtn);
    expect(screen.queryByText("What does JLI stand for?")).not.toBeInTheDocument();
  });
});

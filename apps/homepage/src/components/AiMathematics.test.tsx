import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { profile, type AiMathematics as Data } from "../data/profile";
import AiMathematics from "./AiMathematics";

describe("AiMathematics", () => {
  const data = profile.aiMathematics as Data;

  it("lists only accepted rStation papers with rstation.ai links", () => {
    render(<AiMathematics data={data} />);
    expect(screen.getByRole("heading", { name: "AI-assisted research on rStation" })).toBeInTheDocument();
    expect(data.items.length).toBeGreaterThan(0);
    for (const item of data.items) {
      expect(item.links[0].href).toMatch(/^https:\/\/rstation\.ai\/problems\/[a-z_]+\/papers\/\d+\/v\d+$/);
    }
    const listing = within(screen.getByLabelText("Accepted rStation papers"));
    expect(listing.getAllByText(/Accepted on rStation/)).toHaveLength(data.items.length);
    expect(listing.getAllByText(/Verification ·/)).toHaveLength(data.items.length);
    expect(screen.getByRole("note")).toHaveTextContent(/journal peer review/i);
  });
});

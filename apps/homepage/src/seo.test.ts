import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const html = readFileSync(resolve(process.cwd(), "index.html"), "utf8");

describe("site metadata", () => {
  it("publishes canonical and social metadata", () => {
    expect(html).toContain("Hongmin Li — AI Agents for Automated Research");
    expect(html).toContain(
      'name="description" content="Hongmin Li builds AI agents to automate research across disciplines, from mathematics to biomolecular design."',
    );
    expect(html).toContain('rel="canonical" href="https://li-hongmin.github.io/"');
    expect(html).toContain('property="og:type" content="website"');
    expect(html).toContain(
      'property="og:title" content="Hongmin Li — AI Agents for Automated Research"',
    );
    expect(html).toContain(
      'property="og:description" content="Hongmin Li builds AI agents to automate research across disciplines, from mathematics to biomolecular design."',
    );
    expect(html).toContain('property="og:url" content="https://li-hongmin.github.io/"');
    expect(html).toContain('property="og:image" content="https://li-hongmin.github.io/og.png"');
    expect(html).toContain('name="twitter:card" content="summary_large_image"');
    expect(html).toContain('name="twitter:site" content="@lihongmin_lab"');
    expect(html).toContain('name="twitter:creator" content="@lihongmin_lab"');
    expect(html).toContain(
      'name="twitter:title" content="Hongmin Li — AI Agents for Automated Research"',
    );
    expect(html).toContain(
      'name="twitter:description" content="Hongmin Li builds AI agents to automate research across disciplines, from mathematics to biomolecular design."',
    );
    expect(html).toContain('name="twitter:image" content="https://li-hongmin.github.io/og.png"');
  });
});
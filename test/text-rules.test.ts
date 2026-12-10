import { describe, expect, it } from "vitest";
import { readmeDescription, secretFindings } from "../scripts/lib/core/text-rules.ts";

describe("readmeDescription", () => {
  it("skips leading headings and blank lines and joins the first paragraph", () => {
    expect(readmeDescription("\n# Title\n\n## Sub\n\nFirst line\n  second line.\n\nNext paragraph.\n")).toBe("First line second line.");
  });

  it("is empty when there is no paragraph", () => {
    expect(readmeDescription("# Title\n\n")).toBe("");
  });
});

describe("secretFindings", () => {
  it("ignores ordinary workflow prose", () => {
    const prose = "Ask the user for a token through their tools; never write secret values.\nThe task-runner uses sk-like names.\n";
    expect(secretFindings(prose)).toEqual([]);
  });

  it("finds assigned secrets and cloud keys", () => {
    const text = [["api", "_key = ", "abcdefghijklmnop1234"].join(""), ["AKIA", "ABCDEFGHIJKLMNOP"].join("")].join("\n");
    expect(secretFindings(text).map((finding) => finding.kind)).toEqual(["assigned secret", "AWS access key id"]);
  });
});

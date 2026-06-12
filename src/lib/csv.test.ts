import { describe, expect, it } from "vitest";
import { escapeCsvField, serializeCsvRow } from "./csv";

describe("CSV serialization", () => {
  it("leaves simple fields unquoted", () => {
    expect(escapeCsvField("Music Production")).toBe("Music Production");
  });

  it("quotes fields containing commas", () => {
    expect(escapeCsvField("Doe, Jane")).toBe('"Doe, Jane"');
  });

  it("doubles embedded quotes before wrapping the field", () => {
    expect(escapeCsvField('Jane "JJ" Doe')).toBe('"Jane ""JJ"" Doe"');
  });

  it("quotes fields containing new lines", () => {
    expect(escapeCsvField("Line one\nLine two")).toBe('"Line one\nLine two"');
  });

  it("serializes a complete row safely", () => {
    expect(
      serializeCsvRow([
        "Doe, Jane",
        'jane"doe@example.com',
        "Music, Dance",
        "2026-04-06",
      ]),
    ).toBe('"Doe, Jane","jane""doe@example.com","Music, Dance",2026-04-06');
  });
});

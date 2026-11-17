import { describe, it, expect } from "vitest";
import { getRollingOfferDeadline } from "./offerDeadline";

describe("getRollingOfferDeadline", () => {
  it("rolls to Nov 20 if date is Nov 16 or Nov 17", () => {
    const testDate = new Date(2026, 10, 17); // Nov 17, 2026
    expect(getRollingOfferDeadline(testDate)).toBe("Nov 20");
  });

  it("rolls to Nov 20 if date is Nov 20", () => {
    const testDate = new Date(2026, 10, 20); // Nov 20, 2026
    expect(getRollingOfferDeadline(testDate)).toBe("Nov 20");
  });

  it("rolls to Nov 25 if date is Nov 21", () => {
    const testDate = new Date(2026, 10, 21); // Nov 21, 2026
    expect(getRollingOfferDeadline(testDate)).toBe("Nov 25");
  });

  it("rolls to Dec 5 if date is Dec 1", () => {
    const testDate = new Date(2026, 11, 1); // Dec 1, 2026
    expect(getRollingOfferDeadline(testDate)).toBe("Dec 5");
  });
});

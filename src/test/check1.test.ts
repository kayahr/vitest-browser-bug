import { describe, expect, it } from "vitest";

it("this test is executed in both environments", () => {
    console.log("check1 run in", navigator.userAgent);
    expect(1).toBe(1);
});

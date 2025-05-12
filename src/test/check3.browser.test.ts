import { describe, expect, it } from "vitest";

it("this test must only be executed in browser", () => {
    console.log("check3 run in", navigator.userAgent);
    expect(document).toBeDefined();
});

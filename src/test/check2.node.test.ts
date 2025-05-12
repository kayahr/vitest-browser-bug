import { describe, expect, it } from "vitest";

it("this test must only be executed in node", () => {
    console.log("check2 run in", navigator.userAgent);
    expect(process.versions.node).toBeDefined();
});

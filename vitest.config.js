import { defineConfig } from "vitest/config";

export default defineConfig(
{
    test: {
        include: [ "src/test/**/*.test.ts" ],
        browser: {
            provider: "playwright",
            headless: true,
            instances: [
                {
                    browser: "chromium"
                }
            ]
        }
    }
});

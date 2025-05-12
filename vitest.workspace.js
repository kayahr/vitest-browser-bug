import { defineWorkspace } from "vitest/config";

export default defineWorkspace([
    {
        extends: "./vitest.config.js",
        test: {
            name: "Node",
            exclude: [
                "**/*.browser.test.ts"
            ]
        }
    },
    {
        extends: "./vitest.config.js",
        test: {
            name: "Browser",
            browser: {
                enabled: true
            },
            exclude: [
                "**/*.node.test.ts"
            ]
        }
    }
]);

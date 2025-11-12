import arcjet, { shield, detectBot, slidingWindow } from "@arcjet/node";
import dotenv from "dotenv";

dotenv.config();

const aj = arcjet({
    key: process.env.ARCJET_KEY,
    rules: [
        // Protect from common injection & exploits
        shield({ mode: "LIVE" }),

        // Detect and block bots
        detectBot({
            mode: "LIVE", // use "DRY_RUN" to test without blocking
            allow: [
                "CATEGORY:SEARCH_ENGINE", // allow Google, Bing, etc.
                // "CATEGORY:MONITOR",
                // "CATEGORY:PREVIEW",
            ],
        }),

        // Apply rate limiting
        slidingWindow({
            mode: "LIVE",
            max: 100, // allow 100 requests
            interval: 60, // per 60 seconds
        }),
    ],
});

export default aj;

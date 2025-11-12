import aj from '../config/arcjet.js'
import { isSpoofedBot } from '@arcjet/inspect'

export const arcjetProtection = async (req, res, next) => {
    try {
        // Support different Arcjet versions
        const decision = aj.inspect
            ? await aj.inspect(req)
            : aj.evaluate
            ? await aj.evaluate(req)
            : await aj.protect(req);

        if (decision.isDenied()) {
            if (decision.reason?.isRateLimited?.()) {
                return res.status(429).json({ message: "Too many requests" });
            } else if (decision.reason?.isBot?.()) {
                return res.status(403).json({ message: "Bot detected" });
            } else {
                return res.status(403).json({ message: "Access denied due to policy violation" });
            }
        }

        if (decision.result && decision.result.some(isSpoofedBot)) {
            return res.status(403).json({ message: "Spoofed bot detected" });
        }

        next();
    } catch (error) {
        console.error("Arcjet middleware error:", error);
        return res.status(500).json({ message: "Internal server error in Arcjet middleware" });
    }
};



import { RateLimiter } from "../../core/RateLimiter";

import { RequestContext } from "../../types/RequestContext";
import { RateLimitResult } from "../../types/RateLimitResult";

interface SlidingWindowConfig {

    limit: number;

    window: number;

}

export class SlidingWindow implements RateLimiter {

    private readonly requests = new Map<string, number[]>();

    constructor(

        private readonly config: SlidingWindowConfig

    ) {}

    public async allow(

        context: RequestContext

    ): Promise<RateLimitResult> {

        const now = Date.now();

        const windowStart = now - this.config.window * 1000;

        const timestamps = this.requests.get(
            context.clientIp
        ) ?? [];

        const validRequests = timestamps.filter(
            timestamp => timestamp > windowStart
        );

        if (
            validRequests.length >= this.config.limit
        ) {

            const oldest = validRequests[0];

            return {

                allowed: false,

                remaining: 0,

                resetAfter: Math.ceil(
                    (oldest + this.config.window * 1000 - now) / 1000
                )

            };

        }

        validRequests.push(now);

        this.requests.set(

            context.clientIp,

            validRequests

        );

        return {

            allowed: true,

            remaining:
                this.config.limit - validRequests.length,

            resetAfter: this.config.window

        };

    }

}
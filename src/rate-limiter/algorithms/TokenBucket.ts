import { RateLimiter } from "../../core/RateLimiter";

import { RequestContext } from "../../types/RequestContext";
import { RateLimitResult } from "../../types/RateLimitResult";

interface TokenBucketConfig {

    capacity: number;

    refillRate: number;

}

interface Bucket {

    tokens: number;

    lastRefill: number;

}

export class TokenBucket implements RateLimiter {

    private readonly buckets = new Map<string, Bucket>();

    constructor(

        private readonly config: TokenBucketConfig

    ) {}

    public async allow(

        context: RequestContext

    ): Promise<RateLimitResult> {

        const now = Date.now();

        let bucket = this.buckets.get(

            context.clientIp

        );

        if (!bucket) {

            bucket = {

                tokens: this.config.capacity,

                lastRefill: now

            };

            this.buckets.set(

                context.clientIp,

                bucket

            );

        }

        // --------------------------------
        // Refill Tokens
        // --------------------------------

        const elapsedSeconds =

            (now - bucket.lastRefill) / 1000;

        const refillTokens =

            elapsedSeconds * this.config.refillRate;

        bucket.tokens = Math.min(

            this.config.capacity,

            bucket.tokens + refillTokens

        );

        bucket.lastRefill = now;

        // --------------------------------
        // Reject Request
        // --------------------------------

        if (bucket.tokens < 1) {

            const missingTokens =

                1 - bucket.tokens;

            return {

                allowed: false,

                remaining: 0,

                resetAfter: Math.ceil(

                    missingTokens /

                    this.config.refillRate

                )

            };

        }

        // --------------------------------
        // Consume Token
        // --------------------------------

        bucket.tokens--;

        return {

            allowed: true,

            remaining: Math.floor(

                bucket.tokens

            ),

            resetAfter: Math.ceil(

                (this.config.capacity - bucket.tokens) /

                this.config.refillRate

            )

        };

    }

}
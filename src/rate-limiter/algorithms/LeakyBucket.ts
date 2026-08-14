import { RateLimiter } from "../../core/RateLimiter";

import { RequestContext } from "../../types/RequestContext";
import { RateLimitResult } from "../../types/RateLimitResult";

interface LeakyBucketConfig {

    capacity: number;

    leakRate: number;

}

interface Bucket {

    water: number;

    lastLeak: number;

}

export class LeakyBucket implements RateLimiter {

    private readonly buckets = new Map<string, Bucket>();

    constructor(

        private readonly config: LeakyBucketConfig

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

                water: 0,

                lastLeak: now

            };

            this.buckets.set(

                context.clientIp,

                bucket

            );

        }

        // --------------------------------
        // Leak Water
        // --------------------------------

        const elapsedSeconds =

            (now - bucket.lastLeak) / 1000;

        const leaked =

            elapsedSeconds * this.config.leakRate;

        bucket.water = Math.max(

            0,

            bucket.water - leaked

        );

        bucket.lastLeak = now;

        // --------------------------------
        // Bucket Full
        // --------------------------------

        if (

            bucket.water >= this.config.capacity

        ) {

            const excess =

                bucket.water -

                this.config.capacity +

                1;

            return {

                allowed: false,

                remaining: 0,

                resetAfter: Math.ceil(

                    excess /

                    this.config.leakRate

                )

            };

        }

        // --------------------------------
        // Accept Request
        // --------------------------------

        bucket.water++;

        return {

            allowed: true,

            remaining:

                Math.max(

                    0,

                    this.config.capacity -

                    Math.ceil(bucket.water)

                ),

            resetAfter: Math.ceil(

                bucket.water /

                this.config.leakRate

            )

        };

    }

}
import { RateLimiter } from "../core/RateLimiter";

import { RateLimiterAlgorithm } from "../types/RateLimiterAlgorithm";

import { FixedWindow } from "./algorithms/FixedWindow";
import { SlidingWindow } from "./algorithms/SlidingWindow";
import { TokenBucket } from "./algorithms/TokenBucket";
import { LeakyBucket } from "./algorithms/LeakyBucket";

export interface RateLimiterConfig {

    algorithm: RateLimiterAlgorithm;

    limit: number;

    window: number;

    capacity: number;

    refillRate: number;

    leakRate: number;

}

export class RateLimiterFactory {

    public static create(
        config: RateLimiterConfig
    ): RateLimiter {

        switch (config.algorithm) {

            case RateLimiterAlgorithm.FIXED_WINDOW:

                return new FixedWindow({

                    limit: config.limit,

                    window: config.window

                });

            case RateLimiterAlgorithm.SLIDING_WINDOW:

                return new SlidingWindow({

                    limit: config.limit,

                    window: config.window

                });

            case RateLimiterAlgorithm.TOKEN_BUCKET:

                return new TokenBucket({

                    capacity: config.capacity,

                    refillRate: config.refillRate

                });

            case RateLimiterAlgorithm.LEAKY_BUCKET:

                return new LeakyBucket({

                    capacity: config.capacity,

                    leakRate: config.leakRate

                });

            default:

                throw new Error("Unsupported Rate Limiter Algorithm.");

        }

    }

}
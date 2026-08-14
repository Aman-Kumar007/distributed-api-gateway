import { RateLimiter } from "../../core/RateLimiter";

import { RequestContext } from "../../types/RequestContext";
import { RateLimitResult } from "../../types/RateLimitResult";

interface FixedWindowConfig {

    limit: number;

    window: number;

}

interface WindowData {

    count: number;

    expiresAt: number;

}

export class FixedWindow implements RateLimiter {

    private readonly windows = new Map<string, WindowData>();

    constructor(

        private readonly config: FixedWindowConfig

    ) {}

    public async allow(

        context: RequestContext

    ): Promise<RateLimitResult> {

        const now = Date.now();

        const windowSize = this.config.window * 1000;

        let window = this.windows.get(

            context.clientIp

        );

        if (

            !window ||

            now >= window.expiresAt

        ) {

            window = {

                count: 0,

                expiresAt: now + windowSize

            };

            this.windows.set(

                context.clientIp,

                window

            );

        }

        if (

            window.count >= this.config.limit

        ) {

            return {

                allowed: false,

                remaining: 0,

                resetAfter: Math.ceil(

                    (window.expiresAt - now) / 1000

                )

            };

        }

        window.count++;

        return {

            allowed: true,

            remaining:

                this.config.limit - window.count,

            resetAfter: Math.ceil(

                (window.expiresAt - now) / 1000

            )

        };

    }

}
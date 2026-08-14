import { RequestContext } from "../types/RequestContext";
import { RateLimitResult } from "../types/RateLimitResult";

export interface RateLimiter {

    allow(
        context: RequestContext
    ): Promise<RateLimitResult>;

}
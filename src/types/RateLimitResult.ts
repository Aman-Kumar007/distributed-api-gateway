export interface RateLimitResult {

    allowed: boolean;

    remaining: number;

    resetAfter: number;

}
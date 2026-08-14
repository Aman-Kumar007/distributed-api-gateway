export interface RetryPolicy {

    maxAttempts: number;

    initialDelay: number;

    backoffMultiplier: number;

}
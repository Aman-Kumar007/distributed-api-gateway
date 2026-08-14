export enum RateLimiterAlgorithm {
    FIXED_WINDOW = "fixed-window",
    SLIDING_WINDOW = "sliding-window",
    TOKEN_BUCKET = "token-bucket",
    LEAKY_BUCKET = "leaky-bucket"
}
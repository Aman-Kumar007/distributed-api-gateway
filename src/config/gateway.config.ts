import { LoadBalancerAlgorithm } from "../types/LoadBalancerAlgorithm";
import { RateLimiterAlgorithm } from "../types/RateLimiterAlgorithm";

export const gatewayConfig = {

    /**
     * Gateway
     */
    port: Number(process.env.GATEWAY_PORT) || 3000,

    requestTimeout: 5000,

    /**
     * Health Monitoring
     */
    healthCheckInterval: 10000,

    /**
     * Load Balancer
     */
    loadBalancer: LoadBalancerAlgorithm.ROUND_ROBIN,

    /**
     * Rate Limiter
     */
    rateLimiter: {

        algorithm: RateLimiterAlgorithm.FIXED_WINDOW,

        limit: 100,

        window: 60,

        capacity: 200,

        refillRate: 20,

        leakRate: 10

    },

    /**
     * Retry
     */
    retry: {

        maxAttempts: 3,

        initialDelay: 500,

        backoffMultiplier: 2

    }

} as const;
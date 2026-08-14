export class MetricsCollector {

    private totalRequests = 0;

    private successfulRequests = 0;

    private failedRequests = 0;

    private rateLimitedRequests = 0;

    private retryCount = 0;

    private circuitBreakerTrips = 0;

    private activeConnections = 0;

    private healthyServers = 0;

    private totalLatency = 0;

    private latencySamples = 0;

    /**
     * Request Metrics
     */

    public incrementRequests(): void {

        this.totalRequests++;

    }

    public incrementSuccess(): void {

        this.successfulRequests++;

    }

    public incrementFailures(): void {

        this.failedRequests++;

    }

    public incrementRateLimited(): void {

        this.rateLimitedRequests++;

    }

    public incrementRetries(): void {

        this.retryCount++;

    }

    public incrementCircuitTrips(): void {

        this.circuitBreakerTrips++;

    }

    /**
     * Connection Metrics
     */

    public incrementConnections(): void {

        this.activeConnections++;

    }

    public decrementConnections(): void {

        if (this.activeConnections > 0) {

            this.activeConnections--;

        }

    }

    /**
     * Health Metrics
     */

    public setHealthyServers(

        count: number

    ): void {

        this.healthyServers = count;

    }

    /**
     * Latency Metrics
     */

    public recordLatency(

        milliseconds: number

    ): void {

        this.totalLatency += milliseconds;

        this.latencySamples++;

    }

    public getAverageLatency(): number {

        if (this.latencySamples === 0) {

            return 0;

        }

        return Math.round(

            this.totalLatency /

            this.latencySamples

        );

    }

    /**
     * Snapshot
     */

    public getMetrics() {

        return {

            totalRequests: this.totalRequests,

            successfulRequests: this.successfulRequests,

            failedRequests: this.failedRequests,

            rateLimitedRequests: this.rateLimitedRequests,

            retryCount: this.retryCount,

            circuitBreakerTrips: this.circuitBreakerTrips,

            activeConnections: this.activeConnections,

            healthyServers: this.healthyServers,

            averageLatency: this.getAverageLatency()

        };

    }

}
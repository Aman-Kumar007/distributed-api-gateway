import { MetricsCollector } from "./MetricsCollector";

export class PrometheusExporter {

    constructor(

        private readonly metrics: MetricsCollector

    ) {}

    /**
     * Returns metrics in Prometheus format.
     */
    public export(): string {

        const data = this.metrics.getMetrics();

        return [

            "# HELP gateway_requests_total Total requests",

            "# TYPE gateway_requests_total counter",

            `gateway_requests_total ${data.totalRequests}`,

            "",

            "# HELP gateway_successful_requests Total successful requests",

            "# TYPE gateway_successful_requests counter",

            `gateway_successful_requests ${data.successfulRequests}`,

            "",

            "# HELP gateway_failed_requests Total failed requests",

            "# TYPE gateway_failed_requests counter",

            `gateway_failed_requests ${data.failedRequests}`,

            "",

            "# HELP gateway_rate_limited_requests Total rate limited requests",

            "# TYPE gateway_rate_limited_requests counter",

            `gateway_rate_limited_requests ${data.rateLimitedRequests}`,

            "",

            "# HELP gateway_retry_count Total retries",

            "# TYPE gateway_retry_count counter",

            `gateway_retry_count ${data.retryCount}`,

            "",

            "# HELP gateway_circuit_breaker_trips Total circuit breaker trips",

            "# TYPE gateway_circuit_breaker_trips counter",

            `gateway_circuit_breaker_trips ${data.circuitBreakerTrips}`,

            "",

            "# HELP gateway_active_connections Active backend connections",

            "# TYPE gateway_active_connections gauge",

            `gateway_active_connections ${data.activeConnections}`,

            "",

            "# HELP gateway_healthy_servers Healthy backend servers",

            "# TYPE gateway_healthy_servers gauge",

            `gateway_healthy_servers ${data.healthyServers}`,

            "",

            "# HELP gateway_average_latency_ms Average request latency",

            "# TYPE gateway_average_latency_ms gauge",

            `gateway_average_latency_ms ${data.averageLatency}`

        ].join("\n");

    }

}
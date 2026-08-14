import { MetricsCollector } from "./MetricsCollector";

export class Dashboard {

    constructor(

        private readonly metrics: MetricsCollector

    ) {}

    /**
     * Returns all gateway metrics.
     */
    public getDashboard() {

        return {

            timestamp: new Date().toISOString(),

            ...this.metrics.getMetrics()

        };

    }

}
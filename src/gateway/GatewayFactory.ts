import { BackendServer } from "../types/Server";

import { gatewayConfig } from "../config/gateway.config";

import { ServerPool } from "../load-balancer/ServerPool";
import { LoadBalancerFactory } from "../load-balancer/LoadBalancerFactory";

import { RateLimiterFactory } from "../rate-limiter/RateLimiterFactory";

import { ReverseProxy } from "../proxy/ReverseProxy";

import { HealthChecker } from "../health/HealthChecker";
import { ServerMonitor } from "../health/ServerMonitor";
import { Scheduler } from "../health/Scheduler";

import { RequestPipeline } from "./RequestPipeline";

export class GatewayFactory {

    public static create(
        servers: BackendServer[]
    ): {
        pipeline: RequestPipeline;
        scheduler: Scheduler;
    } {

        const serverPool = new ServerPool(servers);

        const healthChecker = new HealthChecker(
            gatewayConfig.requestTimeout
        );

        const serverMonitor = new ServerMonitor(
            serverPool,
            healthChecker
        );

        const scheduler = new Scheduler(
            serverMonitor,
            gatewayConfig.healthCheckInterval
        );

        const loadBalancer = LoadBalancerFactory.create(
            gatewayConfig.loadBalancer,
            serverPool
        );

        const rateLimiter = RateLimiterFactory.create(
            gatewayConfig.rateLimiter
        );

        const proxy = new ReverseProxy(serverPool);

        const pipeline = new RequestPipeline(
            rateLimiter,
            loadBalancer,
            proxy
        );

        return {
            pipeline,
            scheduler
        };

    }

}
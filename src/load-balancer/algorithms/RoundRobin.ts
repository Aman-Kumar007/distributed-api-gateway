import { LoadBalancer } from "../../core/LoadBalancer";

import { BackendServer } from "../../types/Server";
import { LoadBalancerContext } from "../../types/LoadBalancerContext";

import { ServerPool } from "../ServerPool";

export class RoundRobin implements LoadBalancer {

    private currentIndex = 0;

    constructor(
        private readonly serverPool: ServerPool
    ) {}

    public nextServer(
        _context?: LoadBalancerContext
    ): BackendServer {

        const healthyServers =
            this.serverPool.getHealthyServers();

        if (healthyServers.length === 0) {

            throw new Error(
                "No healthy backend servers available."
            );

        }

        const server =
            healthyServers[
                this.currentIndex %
                healthyServers.length
            ];

        this.currentIndex++;

        return server;

    }

    public addServer(server: BackendServer): void {

        this.serverPool.addServer(server);

    }

    public removeServer(serverId: string): void {

        this.serverPool.removeServer(serverId);

    }

    public getServers(): BackendServer[] {

        return this.serverPool.getServers();

    }

}
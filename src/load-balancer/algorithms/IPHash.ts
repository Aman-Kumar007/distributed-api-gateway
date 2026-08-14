import { createHash } from "crypto";

import { LoadBalancer } from "../../core/LoadBalancer";
import { BackendServer } from "../../types/Server";
import { LoadBalancerContext } from "../../types/LoadBalancerContext";

import { ServerPool } from "../ServerPool";

export class IPHash implements LoadBalancer {

    constructor(
        private readonly serverPool: ServerPool
    ) {}

    public nextServer(
        context?: LoadBalancerContext
    ): BackendServer {

        if (!context?.clientIp) {
            throw new Error("Client IP is required.");
        }

        const healthyServers =
            this.serverPool.getHealthyServers();

        if (healthyServers.length === 0) {
            throw new Error(
                "No healthy backend servers available."
            );
        }

        const hash = createHash("sha256")
            .update(context.clientIp)
            .digest("hex");

        const numericHash = parseInt(
            hash.substring(0, 8),
            16
        );

        const index =
            numericHash % healthyServers.length;

        return healthyServers[index];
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
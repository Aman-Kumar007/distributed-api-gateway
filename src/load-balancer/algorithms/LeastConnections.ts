import { LoadBalancer } from "../../core/LoadBalancer";
import { BackendServer } from "../../types/Server";
import { LoadBalancerContext } from "../../types/LoadBalancerContext";
import { ServerPool } from "../ServerPool";

export class LeastConnections implements LoadBalancer {

    constructor(
        private readonly serverPool: ServerPool
    ) {}

    public nextServer(
        _context?: LoadBalancerContext
    ): BackendServer {

        const healthyServers = this.serverPool.getHealthyServers();

        if (healthyServers.length === 0) {
            throw new Error("No healthy backend servers available.");
        }

        let selectedServer = healthyServers[0];

        for (const server of healthyServers) {

            if (
                server.activeConnections <
                selectedServer.activeConnections
            ) {
                selectedServer = server;
            }

        }

        return selectedServer;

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
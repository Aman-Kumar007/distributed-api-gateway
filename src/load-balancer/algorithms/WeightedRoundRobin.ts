import { LoadBalancer } from "../../core/LoadBalancer";
import { BackendServer } from "../../types/Server";
import { LoadBalancerContext } from "../../types/LoadBalancerContext";
import { ServerPool } from "../ServerPool";

export class WeightedRoundRobin implements LoadBalancer {

    private currentIndex = 0;

    private weightedServers: BackendServer[] = [];

    constructor(
        private readonly serverPool: ServerPool
    ) {

        this.buildWeightedPool();

    }

    private buildWeightedPool(): void {

        this.weightedServers = [];

        const healthyServers =
            this.serverPool.getHealthyServers();

        for (const server of healthyServers) {

            for (let i = 0; i < server.weight; i++) {

                this.weightedServers.push(server);

            }

        }

    }

    public nextServer(
        _context?: LoadBalancerContext
    ): BackendServer {

        this.buildWeightedPool();

        if (this.weightedServers.length === 0) {

            throw new Error(
                "No healthy backend servers available."
            );

        }

        const server =
            this.weightedServers[
                this.currentIndex %
                this.weightedServers.length
            ];

        this.currentIndex++;

        return server;

    }

    public addServer(server: BackendServer): void {

        this.serverPool.addServer(server);

        this.buildWeightedPool();

    }

    public removeServer(serverId: string): void {

        this.serverPool.removeServer(serverId);

        this.buildWeightedPool();

    }

    public getServers(): BackendServer[] {

        return this.serverPool.getServers();

    }

}
import { ServerPool } from "../load-balancer/ServerPool";

import { HealthChecker } from "./HealthChecker";

export class ServerMonitor {

    constructor(

        private readonly serverPool: ServerPool,

        private readonly healthChecker: HealthChecker

    ) {}

    /**
     * Check every backend server.
     */
    public async monitor(): Promise<void> {

        const servers = this.serverPool.getServers();

        for (const server of servers) {

            const healthy = await this.healthChecker.check(server);

            if (healthy) {

                server.healthy = true;

            }

            else {

                server.healthy = false;

            }

        }

    }

}
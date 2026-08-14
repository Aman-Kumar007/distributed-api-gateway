import { BackendServer } from "../types/Server";

export class ServerPool {

    private readonly servers: BackendServer[];

    constructor(
        servers: BackendServer[]
    ) {
        this.servers = servers;
    }

    /**
     * Returns all backend servers.
     */
    public getServers(): BackendServer[] {
        return this.servers;
    }

    /**
     * Returns only healthy servers.
     */
    public getHealthyServers(): BackendServer[] {
        return this.servers.filter(
            server => server.healthy
        );
    }

    /**
     * Returns a server by its ID.
     */
    public getServerById(
        serverId: string
    ): BackendServer | undefined {

        return this.servers.find(
            server => server.id === serverId
        );

    }

    /**
     * Adds a new backend server.
     */
    public addServer(
        server: BackendServer
    ): void {

        this.servers.push(server);

    }

    /**
     * Removes a backend server.
     */
    public removeServer(
        serverId: string
    ): void {

        const index = this.servers.findIndex(
            server => server.id === serverId
        );

        if (index !== -1) {

            this.servers.splice(index, 1);

        }

    }

    /**
     * Marks a server as healthy.
     */
    public markHealthy(
        serverId: string
    ): void {

        const server = this.getServerById(serverId);

        if (server) {

            server.healthy = true;

        }

    }

    /**
     * Marks a server as unhealthy.
     */
    public markUnhealthy(
        serverId: string
    ): void {

        const server = this.getServerById(serverId);

        if (server) {

            server.healthy = false;

        }

    }

    /**
     * Increments active connection count.
     */
    public incrementConnections(
        serverId: string
    ): void {

        const server = this.getServerById(serverId);

        if (server) {

            server.activeConnections++;

        }

    }

    /**
     * Decrements active connection count.
     */
    public decrementConnections(
        serverId: string
    ): void {

        const server = this.getServerById(serverId);

        if (
            server &&
            server.activeConnections > 0
        ) {

            server.activeConnections--;

        }

    }

}
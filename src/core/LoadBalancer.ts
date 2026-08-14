import { BackendServer } from "../types/Server";
import { LoadBalancerContext } from "../types/LoadBalancerContext";

export interface LoadBalancer {

    nextServer(
        context?: LoadBalancerContext
    ): BackendServer;

    addServer(server: BackendServer): void;

    removeServer(serverId: string): void;

    getServers(): BackendServer[];
}
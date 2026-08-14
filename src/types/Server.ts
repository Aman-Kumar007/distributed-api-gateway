export interface BackendServer {

    id: string;

    url: string;

    weight: number;

    healthy: boolean;

    activeConnections: number;

}
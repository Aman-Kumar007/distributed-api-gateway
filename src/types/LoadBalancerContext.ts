export interface LoadBalancerContext {
    clientIp: string;

    method: string;

    path: string;

    headers: Record<string, string | string[] | undefined>;
}
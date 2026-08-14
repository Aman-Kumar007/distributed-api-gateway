export interface RequestContext {

    clientIp: string;

    method: string;

    path: string;

    headers: Record<string, string | string[] | undefined>;

}
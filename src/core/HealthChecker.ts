import { BackendServer } from "../types/Server";

export interface HealthChecker {

    start(): void;

    stop(): void;

    check(server: BackendServer): Promise<boolean>;
}
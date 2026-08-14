import { BackendServer } from "../types/Server";

export const backendServers: BackendServer[] = [
    {
        id: "backend-a",
        url: process.env.BACKEND_A_URL || "http://localhost:5001",
        weight: 1,
        healthy: true,
        activeConnections: 0
    },
    {
        id: "backend-b",
        url: process.env.BACKEND_B_URL || "http://localhost:5002",
        weight: 1,
        healthy: true,
        activeConnections: 0
    },
    {
        id: "backend-c",
        url: process.env.BACKEND_C_URL || "http://localhost:5003",
        weight: 1,
        healthy: true,
        activeConnections: 0
    }
];
import { BackendServer } from "../types/Server";

export const backendServers: BackendServer[] = [

    {

        id: "backend-a",

        url: "http://localhost:5001",

        weight: 1,

        healthy: true,

        activeConnections: 0

    },

    {

        id: "backend-b",

        url: "http://localhost:5002",

        weight: 1,

        healthy: true,

        activeConnections: 0

    },

    {

        id: "backend-c",

        url: "http://localhost:5003",

        weight: 1,

        healthy: true,

        activeConnections: 0

    }

];
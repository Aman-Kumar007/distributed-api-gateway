import { Request, Response } from "express";

import { BackendServer } from "../types/Server";

import { RequestForwarder } from "./RequestForwarder";

import { ServerPool } from "../load-balancer/ServerPool";

export class ReverseProxy {

    private readonly requestForwarder: RequestForwarder;

    constructor(
        private readonly serverPool: ServerPool
    ) {

        this.requestForwarder = new RequestForwarder();

    }

    public async forward(

        req: Request,

        res: Response,

        server: BackendServer

    ): Promise<void> {

        // ------------------------------------
        // Increment Active Connections
        // ------------------------------------

        this.serverPool.incrementConnections(server.id);

        try {

            // ------------------------------------
            // Forward Request
            // ------------------------------------

            await this.requestForwarder.forward(

                req,

                res,

                server

            );

        }

        finally {

            // ------------------------------------
            // Decrement Active Connections
            // ------------------------------------

            this.serverPool.decrementConnections(server.id);

        }

    }

}
import { NextFunction, Request, Response } from "express";

import { MetricsCollector } from "../metrics/MetricsCollector";

export class MetricsMiddleware {

    constructor(

        private readonly metrics: MetricsCollector

    ) {}

    public execute = (

        req: Request,

        res: Response,

        next: NextFunction

    ): void => {

        const start = Date.now();

        this.metrics.incrementRequests();

        res.on("finish", () => {

            if (

                res.statusCode >= 200 &&

                res.statusCode < 400

            ) {

                this.metrics.incrementSuccess();

            }

            else {

                this.metrics.incrementFailures();

            }

            this.metrics.recordLatency(

                Date.now() - start

            );

        });

        next();

    };

}
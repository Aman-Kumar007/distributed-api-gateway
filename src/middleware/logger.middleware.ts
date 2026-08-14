import { NextFunction, Request, Response } from "express";

import { ErrorLogger } from "../logger/ErrorLogger";
import { RequestLogger } from "../logger/RequestLogger";

export class LoggerMiddleware {

    constructor(

        private readonly requestLogger: RequestLogger,

        private readonly errorLogger: ErrorLogger

    ) {}

    public execute = (

        req: Request,

        res: Response,

        next: NextFunction

    ): void => {

        const start = Date.now();

        res.on("finish", () => {

            this.requestLogger.logRequest(

                req.method,

                req.originalUrl,

                "Gateway",

                res.statusCode,

                Date.now() - start

            );

        });

        res.on("error", error => {

            this.errorLogger.logError(

                error,

                "Gateway"

            );

        });

        next();

    };

}
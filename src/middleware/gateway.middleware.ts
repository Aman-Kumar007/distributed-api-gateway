import { NextFunction, Request, Response } from "express";

export class GatewayMiddleware {

    public static execute(

        middlewares: Array<(
            req: Request,
            res: Response,
            next: NextFunction
        ) => void>

    ) {

        return (

            req: Request,

            res: Response,

            next: NextFunction

        ) => {

            let index = 0;

            const run = () => {

                if (index >= middlewares.length) {

                    return next();

                }

                const middleware = middlewares[index++];

                middleware(req, res, run);

            };

            run();

        };

    }

}
import express, {

    Express,

    Request,

    Response

} from "express";

import { BackendServer } from "../types/Server";

import { GatewayFactory } from "./GatewayFactory";
import { RequestPipeline } from "./RequestPipeline";

import { Scheduler } from "../health/Scheduler";

export class GatewayServer {

    private readonly app: Express;

    private readonly pipeline: RequestPipeline;

    private readonly scheduler: Scheduler;

    constructor(
        servers: BackendServer[]
    ) {

        this.app = express();

        const gateway = GatewayFactory.create(
            servers
        );

        this.pipeline = gateway.pipeline;

        this.scheduler = gateway.scheduler;

        this.configureMiddleware();

        this.configureRoutes();

    }

    /**
     * -------------------------
     * Global Middlewares
     * -------------------------
     */
    private configureMiddleware(): void {

        this.app.use(

            express.json()

        );

        this.app.use(

            express.urlencoded({

                extended: true

            })

        );

    }

    /**
     * -------------------------
     * Routes
     * -------------------------
     */
    private configureRoutes(): void {

        this.app.get(

            "/health",

            (_req: Request, res: Response) => {

                res.status(200).json({

                    success: true,

                    service: "Distributed API Gateway",

                    status: "Running"

                });

            }

        );

        this.app.all(

            "*",

            async (

                req: Request,

                res: Response

            ) => {

                try {

                    await this.pipeline.handle(

                        req,

                        res

                    );

                }

                catch (error) {

                    console.error(error);

                    res.status(500).json({

                        success: false,

                        message: "Internal Server Error"

                    });

                }

            }

        );

    }

    /**
     * -------------------------
     * Start Gateway
     * -------------------------
     */
    public start(
        port: number
    ): void {

        this.scheduler.start();

        this.app.listen(

            port,

            () => {

                console.log(

                    `🚀 Gateway running at http://localhost:${port}`

                );

            }

        );

    }

    /**
     * -------------------------
     * Graceful Shutdown
     * -------------------------
     */
    public stop(): void {

        this.scheduler.stop();

    }

}
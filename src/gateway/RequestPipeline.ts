import { Request, Response } from "express";

import { RateLimiter } from "../core/RateLimiter";
import { LoadBalancer } from "../core/LoadBalancer";
import { Proxy } from "../core/Proxy";

export class RequestPipeline {

    constructor(

        private readonly rateLimiter: RateLimiter,

        private readonly loadBalancer: LoadBalancer,

        private readonly proxy: Proxy

    ) {}

    public async handle(

        req: Request,

        res: Response

    ): Promise<void> {

        // -----------------------------
        // Rate Limiting
        // -----------------------------

        const rateLimitResult = await this.rateLimiter.allow({

            clientIp: req.ip || req.socket.remoteAddress || "unknown",

            method: req.method,

            path: req.path,

            headers: req.headers

        });

        if (!rateLimitResult.allowed) {

            res.setHeader(

                "X-RateLimit-Remaining",

                rateLimitResult.remaining.toString()

            );

            res.setHeader(

                "X-RateLimit-Reset",

                rateLimitResult.resetAfter.toString()

            );

            res.status(429).json({

                success: false,

                message: "Too Many Requests"

            });

            return;

        }

        // -----------------------------
        // Load Balancer
        // -----------------------------

        const backendServer = this.loadBalancer.nextServer({

            clientIp: req.ip || req.socket.remoteAddress || "unknown",

            headers: Object.fromEntries(
                Object.entries(req.headers).map(([key, value]) => [
                    key,
                    Array.isArray(value) ? value.join(",") : value ?? ""
                ])
            ),

            method: req.method,

            path: req.path

        });

        // -----------------------------
        // Reverse Proxy
        // -----------------------------

        await this.proxy.forward(

            req,

            res,

            backendServer

        );

    }

}
import { Request, Response } from "express";

import { BackendServer } from "../types/Server";

import { HttpClient } from "./HttpClient";

export class RequestForwarder {

    constructor(

        private readonly httpClient = new HttpClient()

    ) {}

    public async forward(

        req: Request,

        res: Response,

        server: BackendServer

    ): Promise<void> {

        const response = await this.httpClient.request({

            url: `${server.url}${req.originalUrl}`,

            method: req.method,

            headers: req.headers,

            data: req.body,

            params: req.query

        });

        res.status(response.status);

        Object.entries(response.headers).forEach(

            ([key, value]) => {

                if (value !== undefined) {

                    res.setHeader(

                        key,

                        value as string

                    );

                }

            }

        );

        res.send(response.data);

    }

}
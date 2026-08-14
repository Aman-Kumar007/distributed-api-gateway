import { Request, Response } from "express";
import { BackendServer } from "../types/Server";

export interface Proxy {

    forward(

        req: Request,

        res: Response,

        server: BackendServer

    ): Promise<void>;
}
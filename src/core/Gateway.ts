import { Request, Response } from "express";

export interface Gateway {
    handleRequest(req: Request, res: Response): Promise<void>;
}
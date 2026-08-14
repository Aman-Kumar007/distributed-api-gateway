import { Logger } from "./Logger";

export class RequestLogger implements Logger {

    public log(

        message: string

    ): void {

        console.log(

            `[REQUEST] ${new Date().toISOString()} - ${message}`

        );

    }

    /**
     * Logs request information.
     */
    public logRequest(

        method: string,

        path: string,

        backend: string,

        statusCode: number,

        responseTime: number

    ): void {

        this.log(

            `${method} ${path} -> ${backend} | ${statusCode} | ${responseTime} ms`

        );

    }

}
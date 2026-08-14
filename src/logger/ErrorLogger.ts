import { Logger } from "./Logger";

export class ErrorLogger implements Logger {

    public log(

        message: string

    ): void {

        console.error(

            `[ERROR] ${new Date().toISOString()} - ${message}`

        );

    }

    /**
     * Logs an application error.
     */
    public logError(

        error: unknown,

        source: string

    ): void {

        const message =

            error instanceof Error

                ? error.message

                : String(error);

        this.log(

            `[${source}] ${message}`

        );

    }

}
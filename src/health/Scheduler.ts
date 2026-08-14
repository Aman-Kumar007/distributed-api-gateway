import { ServerMonitor } from "./ServerMonitor";

export class Scheduler {

    private timer?: NodeJS.Timeout;

    constructor(

        private readonly serverMonitor: ServerMonitor,

        private readonly interval: number

    ) {}

    /**
     * Starts periodic health checks.
     */
    public start(): void {

        if (this.timer) {

            return;

        }

        this.timer = setInterval(

            async () => {

                try {

                    await this.serverMonitor.monitor();

                }

                catch (error) {

                    console.error(
                        "Health Check Failed:",
                        error
                    );

                }

            },

            this.interval

        );

    }

    /**
     * Stops periodic health checks.
     */
    public stop(): void {

        if (!this.timer) {

            return;

        }

        clearInterval(this.timer);

        this.timer = undefined;

    }

    /**
     * Indicates whether the scheduler is running.
     */
    public isRunning(): boolean {

        return this.timer !== undefined;

    }

}
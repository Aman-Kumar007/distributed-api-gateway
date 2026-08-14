import { ExponentialBackoff } from "./ExponentialBackoff";
import { RetryPolicy } from "./RetryPolicy";

export class RetryExecutor {

    private readonly backoff: ExponentialBackoff;

    constructor(

        private readonly policy: RetryPolicy

    ) {

        this.backoff = new ExponentialBackoff(

            policy

        );

    }

    /**
     * Executes an operation with retry.
     */
    public async execute<T>(

        operation: () => Promise<T>

    ): Promise<T> {

        let lastError: unknown;

        for (

            let attempt = 1;

            attempt <= this.policy.maxAttempts;

            attempt++

        ) {

            try {

                return await operation();

            }

            catch (error) {

                lastError = error;

                if (

                    attempt ===

                    this.policy.maxAttempts

                ) {

                    break;

                }

                const delay =

                    this.backoff.getDelay(

                        attempt

                    );

                await this.sleep(delay);

            }

        }

        throw lastError;

    }

    /**
     * Waits before retrying.
     */
    private sleep(

        milliseconds: number

    ): Promise<void> {

        return new Promise(

            resolve =>

                setTimeout(

                    resolve,

                    milliseconds

                )

        );

    }

}
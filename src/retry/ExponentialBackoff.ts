import { RetryPolicy } from "./RetryPolicy";

export class ExponentialBackoff {

    constructor(

        private readonly policy: RetryPolicy

    ) {}

    /**
     * Returns delay for the given attempt.
     */
    public getDelay(

        attempt: number

    ): number {

        return Math.floor(

            this.policy.initialDelay *

            Math.pow(

                this.policy.backoffMultiplier,

                attempt - 1

            )

        );

    }

}
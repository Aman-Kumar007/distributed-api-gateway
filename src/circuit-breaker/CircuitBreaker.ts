import { FailureTracker } from "./FailureTracker";
import { CircuitState } from "./State";

export class CircuitBreaker {

    private readonly tracker: FailureTracker;

    constructor(

        failureThreshold = 5,

        recoveryTimeout = 10000

    ) {

        this.tracker = new FailureTracker(

            failureThreshold,

            recoveryTimeout

        );

    }

    /**
     * Executes a protected operation.
     */
    public async execute<T>(

        operation: () => Promise<T>

    ): Promise<T> {

        const state = this.tracker.getState();

        /**
         * Circuit is OPEN
         */
        if (state === CircuitState.OPEN) {

            if (this.tracker.canAttemptReset()) {

                this.tracker.moveToHalfOpen();

            }

            else {

                throw new Error(
                    "Circuit Breaker is OPEN."
                );

            }

        }

        try {

            const result = await operation();

            this.tracker.recordSuccess();

            return result;

        }

        catch (error) {

            this.tracker.recordFailure();

            throw error;

        }

    }

    /**
     * Returns the current circuit state.
     */
    public getState(): CircuitState {

        return this.tracker.getState();

    }

}
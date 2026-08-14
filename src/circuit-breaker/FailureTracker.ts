import { CircuitState } from "./State";

export class FailureTracker {

    private failureCount = 0;

    private openedAt?: number;

    private state: CircuitState = CircuitState.CLOSED;

    constructor(

        private readonly failureThreshold: number,

        private readonly recoveryTimeout: number

    ) {}

    /**
     * Returns the current circuit state.
     */
    public getState(): CircuitState {

        return this.state;

    }

    /**
     * Returns the current failure count.
     */
    public getFailureCount(): number {

        return this.failureCount;

    }

    /**
     * Records a successful request.
     */
    public recordSuccess(): void {

        this.failureCount = 0;

        this.state = CircuitState.CLOSED;

        this.openedAt = undefined;

    }

    /**
     * Records a failed request.
     */
    public recordFailure(): void {

        this.failureCount++;

        if (

            this.failureCount >= this.failureThreshold &&

            this.state !== CircuitState.OPEN

        ) {

            this.open();

        }

    }

    /**
     * Determines whether the breaker can
     * transition from OPEN to HALF_OPEN.
     */
    public canAttemptReset(): boolean {

        if (

            this.state !== CircuitState.OPEN ||

            this.openedAt === undefined

        ) {

            return false;

        }

        return (

            Date.now() - this.openedAt >=

            this.recoveryTimeout

        );

    }

    /**
     * Transitions to HALF_OPEN state.
     */
    public moveToHalfOpen(): void {

        this.state = CircuitState.HALF_OPEN;

    }

    /**
     * Opens the circuit.
     */
    public open(): void {

        this.state = CircuitState.OPEN;

        this.openedAt = Date.now();

    }

    /**
     * Resets the breaker to CLOSED state.
     */
    public reset(): void {

        this.failureCount = 0;

        this.state = CircuitState.CLOSED;

        this.openedAt = undefined;

    }

}
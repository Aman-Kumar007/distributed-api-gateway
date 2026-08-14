import { CircuitBreaker } from "./CircuitBreaker";

export class CircuitBreakerManager {

    private readonly breakers = new Map<string, CircuitBreaker>();

    constructor(

        private readonly failureThreshold = 5,

        private readonly recoveryTimeout = 10000

    ) {}

    /**
     * Returns the Circuit Breaker for a backend server.
     * Creates one if it doesn't already exist.
     */
    public getBreaker(

        serverId: string

    ): CircuitBreaker {

        let breaker = this.breakers.get(serverId);

        if (!breaker) {

            breaker = new CircuitBreaker(

                this.failureThreshold,

                this.recoveryTimeout

            );

            this.breakers.set(

                serverId,

                breaker

            );

        }

        return breaker;

    }

    /**
     * Removes the Circuit Breaker for a backend server.
     */
    public removeBreaker(

        serverId: string

    ): void {

        this.breakers.delete(serverId);

    }

    /**
     * Clears all Circuit Breakers.
     */
    public clear(): void {

        this.breakers.clear();

    }

}
import { LoadBalancer } from "../core/LoadBalancer";

import { LoadBalancerAlgorithm } from "../types/LoadBalancerAlgorithm";

import { ServerPool } from "./ServerPool";

import { RoundRobin } from "./algorithms/RoundRobin";
import { LeastConnections } from "./algorithms/LeastConnections";
import { WeightedRoundRobin } from "./algorithms/WeightedRoundRobin";
import { IPHash } from "./algorithms/IPHash";

export class LoadBalancerFactory {

    public static create(
        algorithm: LoadBalancerAlgorithm,
        serverPool: ServerPool
    ): LoadBalancer {

        switch (algorithm) {

            case LoadBalancerAlgorithm.ROUND_ROBIN:
                return new RoundRobin(serverPool);

            case LoadBalancerAlgorithm.LEAST_CONNECTIONS:
                return new LeastConnections(serverPool);

            case LoadBalancerAlgorithm.WEIGHTED_ROUND_ROBIN:
                return new WeightedRoundRobin(serverPool);

            case LoadBalancerAlgorithm.IP_HASH:
                return new IPHash(serverPool);

            default:
                throw new Error(
                    "Unsupported Load Balancer Algorithm."
                );

        }

    }

}
import axios from "axios";

import { BackendServer } from "../types/Server";

export class HealthChecker {

    constructor(

        private readonly timeout: number = 3000

    ) {}

    /**
     * Check whether a backend server is healthy.
     */
    public async check(

        server: BackendServer

    ): Promise<boolean> {

        try {

            const response = await axios.get(

                `${server.url}/health`,

                {

                    timeout: this.timeout

                }

            );

            return response.status === 200;

        }

        catch {

            return false;

        }

    }

}
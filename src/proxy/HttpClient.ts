import axios, {
    AxiosInstance,
    AxiosRequestConfig,
    AxiosResponse
} from "axios";

import { gatewayConfig } from "../config/gateway.config";

export class HttpClient {

    private readonly client: AxiosInstance;

    constructor() {

        this.client = axios.create({

            timeout: gatewayConfig.requestTimeout,

            validateStatus: () => true

        });

    }

    public async request(
        config: AxiosRequestConfig
    ): Promise<AxiosResponse> {

        return this.client.request(config);

    }

}
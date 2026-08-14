import { gatewayConfig } from "./config/gateway.config";
import { backendServers } from "./config/server.config";

import { GatewayServer } from "./gateway/GatewayServer";

const gateway = new GatewayServer(
    backendServers
);

gateway.start(
    gatewayConfig.port
);
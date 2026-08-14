# Distributed API Gateway

> A production-inspired API Gateway built with **Node.js, TypeScript, Express.js, Axios, and Redis** for routing, load balancing, rate limiting, health monitoring, and fault-tolerant request handling.

---

## Architecture


                                        Client
                                        │
                                        ▼
                                ┌──────────────────┐
                                │   API Gateway     │
                                │      :3000        │
                                └────────┬─────────┘
                                        │
                            ┌────────────┼────────────┐
                            ▼            ▼            ▼
                        Backend A    Backend B    Backend C
                        :5001        :5002        :5003


### Request Pipeline


                        Request
                        │
                        ▼
                        Rate Limiting
                        │
                        ▼
                        Load Balancing
                        │
                        ▼
                        Retry / Circuit Breaker
                        │
                        ▼
                        Reverse Proxy
                        │
                        ▼
                        Backend Service


---

## Features

- ⚡ **Load Balancing** — Round Robin, Weighted, Least Connections, IP Hash
- 🛡️ **Rate Limiting** — Fixed Window, Sliding Window, Token Bucket, Leaky Bucket
- 🔄 **Reverse Proxy** — forwards HTTP requests to backend services
- ❤️ **Health Monitoring** — detects unhealthy backends and enables failover
- 🔁 **Fault Tolerance** — retry with exponential backoff and circuit breaker
- 📊 **Observability** — request logging, metrics, and Prometheus-compatible output
- 🔴 **Redis Support** — shared state for distributed rate limiting
- ⚙️ **Configurable Architecture** — strategies and services can be changed independently

---

## Tech Stack

**TypeScript · Node.js · Express.js · Axios · Redis**

---

## Project Structure


src/
├── gateway/          # Request pipeline & gateway server
├── load-balancer/    # Load-balancing strategies
├── rate-limiter/     # Rate-limiting strategies
├── proxy/            # Reverse proxy
├── health/           # Health monitoring
├── retry/            # Retry & backoff
├── circuit-breaker/  # Circuit breaker
├── metrics/          # Metrics & Prometheus
├── logger/           # Request & error logging
├── config/           # Gateway & server configuration
└── types/            # Shared TypeScript types

examples/
├── backend-a/
├── backend-b/
├── backend-c/
└── client/


---

## Getting Started

### 1. Install

```bash
git clone <repository-url>
cd distributed-api-gateway
npm install
```

### 2. Start Backend Services

```bash
npx ts-node examples/backend-a/server.ts
npx ts-node examples/backend-b/server.ts
npx ts-node examples/backend-c/server.ts
```

### 3. Start Gateway

```bash
npm run dev
```

Gateway:

```text
http://localhost:3000
```

### 4. Test

```http
GET http://localhost:3000/health
```

Send requests through the gateway and observe backend routing, rate limiting, and failover behavior.

---

## Design

The project follows a **modular, interface-driven architecture** using:

- Strategy Pattern
- Factory Pattern
- Dependency Injection
- Separation of Concerns

This makes individual components replaceable and the gateway easy to extend.

---

## Future Scope

Docker & Docker Compose · Grafana · OpenTelemetry · Distributed Tracing · Dynamic Service Discovery · Authentication · Request Caching

---

## License

MIT
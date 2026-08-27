# test-app

TypeScript Node.js service exposing a tRPC API.

## Requirements

- Docker and Docker Compose
- Make
- Node.js 24, only if you want to run npm commands outside Docker

## Environment

Create a local `.env` file from the distributed example:

```sh
cp .env.dist .env
```

Available variables:

```env
NODE_ENV=development
PORT=3000
LAUNCH_MODE=live
```

`PORT` is used both by the application inside the container and by Docker Compose for the exposed host port.

## Run The Service

Start the service with Docker Compose:

```sh
make up
```

This builds the Docker image, starts the `app` service, and waits until the Docker health check passes.

The service is then available on:

```txt
http://localhost:3000
```

Stop the service:

```sh
make down
```

## Health Check

The tRPC health check procedure is exposed at:

```txt
GET /healthCheck
```

Example:

```sh
curl http://localhost:3000/healthCheck
```

Expected response:

```json
{
  "result": {
    "data": {
      "status": "ok"
    }
  }
}
```

Docker Compose uses this endpoint to mark the container as healthy.

## Development Commands

The Makefile runs project commands inside the Docker container with `docker exec`.

Build:

```sh
make build
```

Lint:

```sh
make lint
```

Test:

```sh
make test
```

Each command starts the `app` container in the background if needed, then executes the matching npm script inside it.

## Direct npm Commands

If dependencies are installed locally, the same commands can be run without Docker:

```sh
npm run build
npm run lint
npm run test
```

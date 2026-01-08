# AMAN FE

This is front-end repository for AMAN.

## Development URLs

- FE:
- BE:

## Staging URLs

- FE:
- BE:

## Production URLs

- FE:
- BE:

## Prerequisites

- Node.js >= 18.14.0
- pnpm >= 7.27.0
- Docker

You can check how to setup local development environment in [this link](https://docs-scrum.impstudio.id/docs/engineering/local-development-setup)

## Installation

```shell
pnpm install
```

## Development

Before running your local development, you need to create `.env.local` file in the root directory. You can copy `.env.example` file and rename it to `.env.local`.

To run the dev server run the following command:

```shell
pnpm dev
```

If you want to run the dev server with docker, you can run the following command:

```shell
# Create a network, which allows containers to communicate
# with each other, by using their container name as a hostname
# you only need to run this command once
docker network create my_network

# Run the dev server
docker compose -f docker-compose.dev.yml up  --build --force-recreate

# Alternatively you can run the dev server with node script (check package.json)
pnpm dev:docker
```

## Dependencies

### Adding a dependency

<https://pnpm.io/cli/add>

```shell
# production dependency
pnpm add <package-name>

# development dependency
pnpm add -D <package-name>
```

## Build

```shell
pnpm build
```

## Useful commands

```shell
# Stop all running containers
docker kill $(docker ps -aq) && docker rm $(docker ps -aq)

# Free space
docker system prune -af --volumes
```

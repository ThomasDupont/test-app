COMPOSE := docker compose
APP_CONTAINER := test-app

.PHONY: build test lint up down app-up

app-up:
	$(COMPOSE) up -d --remove-orphans app

build: app-up
	docker exec $(APP_CONTAINER) npm run build

test: app-up
	docker exec $(APP_CONTAINER) npm run test

lint: app-up
	docker exec $(APP_CONTAINER) npm run lint

up:
	$(COMPOSE) up --build --wait --remove-orphans app

down:
	$(COMPOSE) down --remove-orphans

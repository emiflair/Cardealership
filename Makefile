# Car Dealership Docker Management

.PHONY: help build up down logs clean dev prod restart

# Default target
help:
	@echo "Car Dealership Docker Commands:"
	@echo "  build          - Build all Docker images"
	@echo "  up             - Start all services (production)"
	@echo "  dev            - Start all services (development with hot reload)"
	@echo "  down           - Stop all services"
	@echo "  logs           - Show logs from all services"
	@echo "  restart        - Restart all services"
	@echo "  clean          - Stop services and remove volumes"
	@echo "  build-frontend - Build React frontend"
	@echo "  shell-django   - Open shell in Django container"
	@echo "  shell-api      - Open shell in API container"

# Build all images
build:
	@echo "Building all Docker images..."
	docker-compose build --no-cache

# Start production environment
up:
	@echo "Starting production environment..."
	$(MAKE) build-frontend
	docker-compose up -d
	@echo "Services started! Access at:"
	@echo "  Django App: http://localhost:8000"
	@echo "  Database API: http://localhost:3030"
	@echo "  MongoDB: localhost:27017"

# Start development environment
dev:
	@echo "Starting development environment..."
	$(MAKE) build-frontend
	docker-compose -f docker-compose.dev.yml up -d
	@echo "Development environment started!"
	@echo "  Django App: http://localhost:8000"
	@echo "  Database API: http://localhost:3030"

# Build React frontend
build-frontend:
	@echo "Building React frontend..."
	cd server/frontend && npm install && npm run build

# Stop all services
down:
	@echo "Stopping all services..."
	docker-compose down
	docker-compose -f docker-compose.dev.yml down

# Show logs
logs:
	docker-compose logs -f

# Restart services
restart:
	$(MAKE) down
	$(MAKE) up

# Clean everything (including volumes)
clean:
	@echo "Cleaning up containers and volumes..."
	docker-compose down -v
	docker-compose -f docker-compose.dev.yml down -v
	docker system prune -f

# Open Django shell
shell-django:
	docker exec -it dealership_django /bin/bash

# Open API shell
shell-api:
	docker exec -it dealership_api /bin/sh

# Database operations
db-migrate:
	docker exec dealership_django python manage.py migrate

db-shell:
	docker exec -it dealership_mongo mongosh dealershipsDB

# Check service status
status:
	docker-compose ps
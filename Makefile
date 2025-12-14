.PHONY: help install dev build docker-up docker-down docker-build clean

help: ## Show this help message
	@echo 'Usage: make [target]'
	@echo ''
	@echo 'Available targets:'
	@awk 'BEGIN {FS = ":.*?## "} /^[a-zA-Z_-]+:.*?## / {printf "  %-15s %s\n", $$1, $$2}' $(MAKEFILE_LIST)

install: ## Install dependencies for both apps
	@echo "Installing host app dependencies..."
	cd host && npm install
	@echo "Installing remote app dependencies..."
	cd remote && npm install
	@echo "Installation complete!"

dev: ## Start both apps in development mode (requires two terminals)
	@echo "To start the apps, run in separate terminals:"
	@echo "Terminal 1: cd remote && npm run dev"
	@echo "Terminal 2: cd host && npm run dev"

build: ## Build both apps for production
	@echo "Building remote app..."
	cd remote && npm run build
	@echo "Building host app..."
	cd host && npm run build
	@echo "Build complete!"

docker-up: ## Start applications with Docker Compose
	docker-compose up --build

docker-up-detached: ## Start applications with Docker Compose in detached mode
	docker-compose up -d --build

docker-down: ## Stop Docker containers
	docker-compose down

docker-build: ## Build Docker images
	docker-compose build

docker-logs: ## View Docker logs
	docker-compose logs -f

clean: ## Clean build artifacts and node_modules
	@echo "Cleaning host app..."
	cd host && rm -rf dist node_modules
	@echo "Cleaning remote app..."
	cd remote && rm -rf dist node_modules
	@echo "Clean complete!"


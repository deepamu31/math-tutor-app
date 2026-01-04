.PHONY: help install run docker-build docker-up docker-down test clean

help:
	@echo "LinkedIn Blog Generator Agent - Makefile"
	@echo ""
	@echo "Available commands:"
	@echo "  make install      - Install dependencies"
	@echo "  make run          - Run the server locally"
	@echo "  make docker-build  - Build Docker image"
	@echo "  make docker-up    - Start Docker container"
	@echo "  make docker-down  - Stop Docker container"
	@echo "  make test         - Run tests"
	@echo "  make clean        - Clean up generated files"

install:
	pip install -r requirements.txt

run:
	python run.py

docker-build:
	docker-compose build

docker-up:
	docker-compose up -d

docker-down:
	docker-compose down

test:
	pytest tests/ -v

clean:
	find . -type d -name __pycache__ -exec rm -r {} +
	find . -type f -name "*.pyc" -delete
	find . -type f -name "*.pyo" -delete



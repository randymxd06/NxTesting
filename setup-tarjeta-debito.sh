#!/bin/bash

# Clean up existing files
rm -rf libs/tarjeta_debito/src/lib

# Create domain layer
mkdir -p libs/tarjeta_debito/src/domain/models
mkdir -p libs/tarjeta_debito/src/domain/ports

# Create application layer
mkdir -p libs/tarjeta_debito/src/application/ports
mkdir -p libs/tarjeta_debito/src/application/services

# Create infrastructure layer
mkdir -p libs/tarjeta_debito/src/infrastructure/adapters/in-memory

# Create test directories
mkdir -p libs/tarjeta_debito/test/unit
mkdir -p libs/tarjeta_debito/test/integration

echo "Directory structure created successfully!"

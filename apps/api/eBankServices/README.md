# eBank Cibao - API Service

This is the API service for eBank Cibao's debit card management system. The service provides endpoints for managing debit cards, including creating, retrieving, and updating card statuses.

## Information Flow

The application follows a clean architecture pattern with the following layers:

1. **Presentation Layer (Controllers)**: Handles HTTP requests and responses
2. **Application Layer (Services)**: Implements business logic
3. **Domain Layer (Models/Ports)**: Defines business entities and interfaces
4. **Infrastructure Layer (Repositories)**: Implements data access

### Sequence Diagram

```mermaid
sequenceDiagram
    participant Client as Client
    participant Controller as TarjetaDebitoController
    participant Service as TarjetaDebitoService
    participant Repository as TarjetaDebitoInMemoryRepository
    
    %% Create Card Flow
    Client->>Controller: POST /api/tarjetas-debito
    Controller->>Service: crearTarjeta(crearTarjetaDto)
    Service->>Repository: crear(crearTarjetaDto)
    Repository-->>Service: TarjetaDebito
    Service-->>Controller: TarjetaDebitoDTO
    Controller-->>Client: 201 Created
    
    %% Get Card Flow
    Client->>Controller: GET /api/tarjetas-debito/{id}
    Controller->>Service: buscarPorId(id)
    Service->>Repository: buscarPorId(id)
    Repository-->>Service: TarjetaDebito
    Service-->>Controller: TarjetaDebitoDTO
    Controller-->>Client: 200 OK
    
    %% List Cards by Client Flow
    Client->>Controller: GET /api/tarjetas-debito/cliente/{clienteId}
    Controller->>Service: listarPorCliente(clienteId)
    Service->>Repository: listarPorCliente(clienteId)
    Repository-->>Service: TarjetaDebito[]
    Service-->>Controller: TarjetaDebitoDTO[]
    Controller-->>Client: 200 OK
    
    %% Update Card Status Flow
    Client->>Controller: PUT /api/tarjetas-debito/{id}/bloquear
    Controller->>Service: bloquearTarjeta(id)
    Service->>Repository: bloquearTarjeta(id)
    Repository-->>Service: TarjetaDebito
    Service-->>Controller: TarjetaDebitoDTO
    Controller-->>Client: 200 OK
```

## Project Structure

```
src/
├── app/
│   └── app.module.ts         # Root application module
├── modules/
│   └── tarjeta-debito/       # Debit card feature module
│       ├── application/      # Application services and DTOs
│       ├── domain/           # Domain models and interfaces
│       └── infrastructure/   # Infrastructure implementations
│           ├── controllers/  # HTTP controllers
│           └── in-memory/    # In-memory repository implementation
└── main.ts                   # Application entry point
```

## Key Components

### 1. Domain Layer
- **Models**: Define the core business entities (e.g., `TarjetaDebito`)
- **Ports/Interfaces**: Define contracts for external interactions

### 2. Application Layer
- **Services**: Implement business logic and orchestrate domain objects
- **DTOs**: Data Transfer Objects for input/output validation

### 3. Infrastructure Layer
- **Controllers**: Handle HTTP requests and responses
- **Repositories**: Implement data access logic (in-memory in this case)

### 4. Presentation Layer
- **API Endpoints**: RESTful endpoints for client interaction
- **Swagger Documentation**: Auto-generated API documentation

## Running the Application

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npx nx serve @e-bank-cibao/eBankServices
   ```

3. Access the API documentation:
   - Swagger UI: http://localhost:3000/api/docs
   - API Base URL: http://localhost:3000/api

## Testing

Run the test suite with:

```bash
npx nx test @e-bank-cibao/eBankServices
```

## Dependencies

- NestJS: Framework for building efficient, scalable Node.js server-side applications
- Swagger: API documentation
- class-validator: For input validation
- class-transformer: For object transformation

## Development

This project uses Nx for monorepo management. Common commands:

- `npx nx serve @e-bank-cibao/eBankServices`: Start the development server
- `npx nx build @e-bank-cibao/eBankServices`: Build the application
- `npx nx test @e-bank-cibao/eBankServices`: Run tests

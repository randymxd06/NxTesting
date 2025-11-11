# Tarjeta de Débito Module

## Overview
This module demonstrates a complete implementation of a debit card management system using:
- **Shared Library**: `@e-bank-cibao/tarjeta_debito` (TypeScript library with domain models)
- **Clean Architecture**: Ports & Adapters pattern
- **React Context**: State management
- **RxJS**: Reactive programming for API calls
- **TailwindCSS**: Modern UI styling

## Features Demonstrated

### 1. **Create New Debit Cards** 
- Form to create cards with different account types (Ahorros, Corriente, Nómina, etc.)
- Uses the shared `TarjetaDebito` domain model from the library
- Generates unique 16-digit card numbers and CVV
- Sets expiration date to 5 years from creation
- Initial state: INACTIVA

### 2. **List All Cards**
- Beautiful card-style UI showing all debit cards
- Displays card number (masked), expiration date, balance, and status
- Color-coded status badges (ACTIVA, BLOQUEADA, INACTIVA, VENCIDA)
- Responsive grid layout

### 3. **Block/Unblock Cards**
- One-click blocking for active cards
- One-click unblocking for blocked cards
- Real-time state updates
- Uses domain methods from the shared library

### 4. **Domain Model Features** (from `@e-bank-cibao/tarjeta_debito`)
- `TarjetaDebito` class with business logic:
  - `activar()` - Activate a card
  - `bloquear()` - Block a card
  - `acreditar(monto)` - Credit balance
  - `debitar(monto)` - Debit balance
  - `estaVencida()` - Check if expired
- `EstadoTarjeta` enum (ACTIVA, INACTIVA, BLOQUEADA, VENCIDA)
- `TipoCuenta` enum (AHORROS, CORRIENTE, NOMINA, PLAZO_FIJO, JUVENIL)

## Architecture

### Clean Architecture Layers

```
├── pages/
│   └── TarjetaDebitoPage.tsx          # Main page component
├── components/
│   ├── TarjetaDebitoList.tsx          # List/display component
│   └── CrearTarjetaForm.tsx           # Create form component
├── context/
│   └── TarjetaDebitoContext.tsx       # React Context for state
├── app/
│   ├── services/
│   │   └── tarjeta-debito.service.ts  # Business logic hook
│   └── ports/
│       └── tarjeta-debito.port.ts     # Interface/contract
├── infrastructure/
│   ├── repositories/
│   │   └── tarjeta-debito.rest.repository.ts  # REST API implementation
│   └── dtos/
│       └── tarjeta-debito.dto.ts      # Data Transfer Objects
└── domain/
    └── models/
        └── tarjeta-debito.model.ts    # Re-exports from shared lib
```

### Data Flow

1. **Component** → calls hook from Context
2. **Context** → provides service methods
3. **Service** → uses Port interface
4. **Repository** → implements Port, calls REST API
5. **API** → returns data
6. **Domain Model** (from shared lib) → validates and processes

## API Integration

### Endpoints Used

```typescript
GET    /api/tarjetas-debito/cliente/:clienteId  // List cards
GET    /api/tarjetas-debito/:id                 // Get card by ID
POST   /api/tarjetas-debito                     // Create card
PUT    /api/tarjetas-debito/:id/bloquear        // Block card
PUT    /api/tarjetas-debito/:id/desbloquear     // Unblock card
```

### Repository Pattern

The `TarjetaDebitoRestRepository` implements the `TarjetaDebitoPort` interface:

```typescript
export interface TarjetaDebitoPort {
  buscarPorId(id: string): Observable<TarjetaDebito | null>;
  listarPorCliente(clienteId: string): Observable<TarjetaDebito[]>;
  crear(dto: CrearTarjetaDebitoDTO): Observable<TarjetaDebito>;
  bloquearTarjeta(id: string): Observable<TarjetaDebito>;
  desbloquearTarjeta(id: string): Observable<TarjetaDebito>;
}
```

## Shared Library Usage

### Import from Library

```typescript
import { 
  TarjetaDebito, 
  EstadoTarjeta, 
  TipoCuenta 
} from '@e-bank-cibao/tarjeta_debito';
```

### Using Domain Models

```typescript
// Create a new card using the domain model
const nuevaTarjeta = TarjetaDebito.crear({
  clienteId: 'client-123',
  tipoCuenta: TipoCuenta.AHORROS
});

// Use domain methods
nuevaTarjeta.activar();
nuevaTarjeta.acreditar(1000);
nuevaTarjeta.debitar(50);
nuevaTarjeta.bloquear();
```

## Configuration

### Vite Configuration
The library is resolved via alias in `vite.config.ts`:

```typescript
resolve: {
  alias: {
    '@e-bank-cibao/tarjeta_debito': path.resolve(__dirname, '../../../libs/tarjeta_debito/src/index.ts'),
  },
}
```

### TypeScript Configuration
Path mapping in `tsconfig.app.json`:

```json
"paths": {
  "@e-bank-cibao/tarjeta_debito": ["../../../libs/tarjeta_debito/src/index.ts"],
  "@e-bank-cibao/tarjeta_debito/*": ["../../../libs/tarjeta_debito/src/*"]
}
```

## Running the Application

1. **Start the dev server**:
   ```bash
   npx nx serve @e-bank-cibao/eBankWeb
   ```

2. **Navigate to the page**:
   ```
   http://localhost:4200/tarjetas-debito
   ```

3. **Test the features**:
   - Click "+ Nueva Tarjeta" to create a card
   - Select account type and submit
   - View the card in the list
   - Block/unblock cards using the action buttons

## Key Technologies

- **React 18** - UI framework
- **TypeScript** - Type safety
- **RxJS** - Reactive programming
- **TailwindCSS** - Styling
- **Vite** - Build tool & dev server
- **Nx** - Monorepo management
- **Clean Architecture** - Design pattern

## Benefits of This Architecture

1. **Separation of Concerns**: Each layer has a single responsibility
2. **Testability**: Easy to mock dependencies and test in isolation
3. **Reusability**: Domain models shared across web and API
4. **Maintainability**: Clear structure makes changes easier
5. **Type Safety**: Full TypeScript support end-to-end
6. **Scalability**: Easy to add new features or swap implementations

## Next Steps

To extend this module, you could add:
- Card activation feature
- Transaction history
- Balance operations (credit/debit)
- Card details modal
- Search and filter functionality
- Pagination for large lists
- Real-time updates with WebSockets

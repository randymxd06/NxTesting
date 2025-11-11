import { Test, TestingModule } from '@nestjs/testing';
import { TarjetaDebitoService } from '../../src/modules/tarjeta-debito/application/services/tarjeta-debito.service';
import { TarjetaDebito } from '../../src/modules/tarjeta-debito/domain/models/tarjeta-debito.model';
import { EstadoTarjeta } from '../../src/modules/tarjeta-debito/domain/enums/estado-tarjeta.enum';
import { TipoCuenta } from '../../src/modules/tarjeta-debito/domain/enums/tipo-cuenta.enum';

// Mock del repositorio
const mockTarjetaDebitoRepository = {
  crear: jest.fn(),
  buscarPorId: jest.fn(),
  listarPorCliente: jest.fn(),
  actualizar: jest.fn(),
  bloquearTarjeta: jest.fn(),
  desbloquearTarjeta: jest.fn(),
};

describe('TarjetaDebitoService', () => {
  let service: TarjetaDebitoService;
  let tarjeta: TarjetaDebito;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TarjetaDebitoService,
        {
          provide: 'TarjetaDebitoRepositoryPort',
          useValue: mockTarjetaDebitoRepository,
        },
      ],
    }).compile();

    service = module.get<TarjetaDebitoService>(TarjetaDebitoService);

    // Crear un mock de tarjeta con los métodos necesarios
    tarjeta = {
      id: '123e4567-e89b-12d3-a456-426614174000',
      numero: '4111111111111111',
      fechaVencimiento: new Date('2025-12-31'),
      cvv: '123',
      estado: EstadoTarjeta.ACTIVA,
      saldo: 1000,
      clienteId: 'cliente-123',
      tipoCuenta: TipoCuenta.AHORROS,
      fechaCreacion: new Date(),
      fechaActualizacion: new Date(),
      activar: jest.fn(),
      bloquear: jest.fn(),
      estaVencida: jest.fn().mockReturnValue(false),
      acreditar: jest.fn(function(monto: number) {
        (this as { saldo: number }).saldo += monto;
      }),
      debitar: jest.fn(function(monto: number) {
        const self = this as { saldo: number };
        if (self.saldo < monto) {
          throw new Error('Saldo insuficiente');
        }
        self.saldo -= monto;
      })
    } as unknown as TarjetaDebito;

    // Limpiar los mocks antes de cada test
    jest.clearAllMocks();
  });

  it('debería estar definido', () => {
    expect(service).toBeDefined();
  });

  describe('crear', () => {
    it('debería crear una nueva tarjeta', async () => {
      const crearDto = {
        clienteId: 'cliente-123',
        tipoCuenta: TipoCuenta.AHORROS,
      };

      mockTarjetaDebitoRepository.crear.mockResolvedValue(tarjeta);

      const resultado = await service.crear(crearDto);

      expect(mockTarjetaDebitoRepository.crear).toHaveBeenCalledWith(crearDto);
      expect(resultado).toEqual(tarjeta);
    });
  });

  describe('buscarPorId', () => {
    it('debería retornar una tarjeta por su ID', async () => {
      mockTarjetaDebitoRepository.buscarPorId.mockResolvedValue(tarjeta);

      const resultado = await service.buscarPorId(tarjeta.id);

      expect(mockTarjetaDebitoRepository.buscarPorId).toHaveBeenCalledWith(tarjeta.id);
      expect(resultado).toEqual(tarjeta);
    });

    it('debería lanzar un error si la tarjeta no existe', async () => {
      mockTarjetaDebitoRepository.buscarPorId.mockResolvedValue(null);

      await expect(service.buscarPorId('id-inexistente')).rejects.toThrow(
        'Tarjeta no encontrada',
      );
    });
  });
  describe('activar', () => {
    it('debería activar una tarjeta inactiva', async () => {
      const tarjetaInactiva = {
        ...tarjeta,
        estado: EstadoTarjeta.INACTIVA,
        activar: jest.fn().mockImplementation(function(this: { estado: EstadoTarjeta }) {
          this.estado = EstadoTarjeta.ACTIVA;
        })
      } as unknown as TarjetaDebito;
      
      mockTarjetaDebitoRepository.buscarPorId.mockResolvedValue(tarjetaInactiva);
      mockTarjetaDebitoRepository.actualizar.mockImplementation((t) => t);

      await service.activar(tarjetaInactiva.id);

      expect(tarjetaInactiva.activar).toHaveBeenCalled();
      expect(mockTarjetaDebitoRepository.actualizar).toHaveBeenCalled();
    });
  });

  describe('bloquear', () => {
    it('debería bloquear una tarjeta activa', async () => {
      const tarjetaParaBloquear = {
        ...tarjeta,
        bloquear: jest.fn().mockImplementation(function(this: { estado: EstadoTarjeta }) {
          this.estado = EstadoTarjeta.BLOQUEADA;
        })
      } as unknown as TarjetaDebito;
      
      mockTarjetaDebitoRepository.buscarPorId.mockResolvedValue(tarjetaParaBloquear);
      mockTarjetaDebitoRepository.actualizar.mockImplementation((t) => t);

      await service.bloquear(tarjetaParaBloquear.id);

      expect(tarjetaParaBloquear.bloquear).toHaveBeenCalled();
      expect(mockTarjetaDebitoRepository.actualizar).toHaveBeenCalled();
    });
  });

  describe('desbloquear', () => {
    it('debería desbloquear una tarjeta bloqueada', async () => {
      const tarjetaBloqueada = {
        ...tarjeta,
        estado: EstadoTarjeta.BLOQUEADA,
        estaVencida: jest.fn().mockReturnValue(false)
      } as unknown as TarjetaDebito;
      
      mockTarjetaDebitoRepository.buscarPorId.mockResolvedValue(tarjetaBloqueada);
      mockTarjetaDebitoRepository.desbloquearTarjeta.mockResolvedValue(tarjeta);

      const resultado = await service.desbloquear(tarjetaBloqueada.id);

      expect(tarjetaBloqueada.estaVencida).toHaveBeenCalled();
      expect(mockTarjetaDebitoRepository.desbloquearTarjeta)
        .toHaveBeenCalledWith(tarjetaBloqueada.id);
      expect(resultado).toEqual(tarjeta);
    });

    it('no debería desbloquear una tarjeta vencida', async () => {
      const tarjetaVencida = {
        ...tarjeta,
        estado: EstadoTarjeta.BLOQUEADA,
        estaVencida: jest.fn().mockReturnValue(true)
      } as unknown as TarjetaDebito;
      
      mockTarjetaDebitoRepository.buscarPorId.mockResolvedValue(tarjetaVencida);

      await expect(service.desbloquear(tarjetaVencida.id)).rejects.toThrow(
        'No se puede desbloquear una tarjeta vencida',
      );
    });
  });

  describe('acreditar', () => {
    it('debería acreditar saldo a una tarjeta', async () => {
      const saldoInicial = tarjeta.saldo;
      const monto = 500;
      
      mockTarjetaDebitoRepository.buscarPorId.mockResolvedValue(tarjeta);
      mockTarjetaDebitoRepository.actualizar.mockImplementation((t) => t);

      const resultado = await service.acreditar(tarjeta.id, monto);

      expect(tarjeta.acreditar).toHaveBeenCalledWith(monto);
      expect(mockTarjetaDebitoRepository.actualizar).toHaveBeenCalled();
      expect(resultado.saldo).toBe(saldoInicial + monto);
    });
  });

  describe('debitar', () => {
    it('debería debitar saldo de una tarjeta', async () => {
      const saldoInicial = tarjeta.saldo;
      const monto = 500;
      
      mockTarjetaDebitoRepository.buscarPorId.mockResolvedValue(tarjeta);
      mockTarjetaDebitoRepository.actualizar.mockImplementation((t) => t);

      const resultado = await service.debitar(tarjeta.id, monto);

      expect(tarjeta.debitar).toHaveBeenCalledWith(monto);
      expect(mockTarjetaDebitoRepository.actualizar).toHaveBeenCalled();
      expect(resultado.saldo).toBe(saldoInicial - monto);
    });

    it('no debería permitir un débito mayor al saldo disponible', async () => {
      const monto = tarjeta.saldo + 1; // Intenta debitar más del saldo disponible
      
      mockTarjetaDebitoRepository.buscarPorId.mockResolvedValue(tarjeta);

      await expect(service.debitar(tarjeta.id, monto)).rejects.toThrow(
        'Saldo insuficiente',
      );
    });
  });
});

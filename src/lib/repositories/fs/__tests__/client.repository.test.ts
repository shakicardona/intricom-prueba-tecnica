import { describe, it, expect, beforeAll, afterAll, beforeEach, vi } from 'vitest';
import fs from 'fs';
import path from 'path';
import { ClientFsRepository } from '../client.repository';

// Mock del archivo de configuración para usar un directorio de pruebas separado y no pisar datos reales
vi.mock('@/lib/config', () => ({
  getConfig: () => ({
    DATA_TYPE: 'FS',
    FS_FOLDER: './data_fs_test_client',
  }),
}));

/**
 * TODO: Implementar el resto de pruebas CRUD para Hotel y Booking.
 * Por limitaciones de tiempo en la prueba técnica, se incluyen solo las pruebas unitarias básicas
 * para verificar la inicialización de archivos y persistencia elemental del repositorio de Clientes.
 */
describe('ClientFsRepository (Pruebas Básicas de Humo)', () => {
  const testDir = path.resolve(process.cwd(), './data_fs_test_client');
  let repository: ClientFsRepository;

  // Limpiar la carpeta de test antes de empezar
  beforeAll(() => {
    fs.rmSync(testDir, { recursive: true, force: true });
  });

  // Limpiar la carpeta de test al finalizar todas las pruebas
  afterAll(() => {
    fs.rmSync(testDir, { recursive: true, force: true });
  });

  // Limpiar y resetear el entorno antes de cada test individual (Aislamiento)
  beforeEach(() => {
    fs.rmSync(testDir, { recursive: true, force: true });
    repository = new ClientFsRepository();
  });

  it('debería poder registrar un cliente y persistirlo físicamente', async () => {
    const clientData = {
      id: 0,
      name: 'Juan Pérez',
      address: 'Calle Mayor 123',
      phone: '600000000',
      createdDate: '',
    };

    const createdClient = await repository.create(clientData);

    expect(createdClient.id).toBe(1);
    expect(createdClient.name).toBe('Juan Pérez');
    
    // Verificar que el archivo realmente existe en el disco
    const filePath = path.join(testDir, 'Client', '1.json');
    expect(fs.existsSync(filePath)).toBe(true);
  });

  it('debería recuperar un cliente existente por su ID', async () => {
    const clientData = {
      id: 0,
      name: 'Maria Gomez',
      address: 'Av. Gran Via 45',
      phone: '611111111',
      createdDate: '',
    };

    const created = await repository.create(clientData);
    const fetched = await repository.getById(created.id);

    expect(fetched).not.toBeNull();
    expect(fetched?.name).toBe('Maria Gomez');
    expect(fetched?.id).toBe(created.id);
  });
});

import fs from 'fs';
import path from 'path';
import { getConfig } from '../../config';

const ENTITIES = ['Client', 'Hotel', 'HotelBooking', 'Booking'];

/**
 * Inicializa el FileSystem para el almacenamiento local.
 * Crea la carpeta raíz del FS_FOLDER y los subdirectorios para cada entidad
 * junto con su archivo de metadatos inicial `_metadata.json` si no existen.
 */
export function initFs(): void {
  const config = getConfig();
  if (config.DATA_TYPE !== 'FS') {
    return;
  }

  const baseDir = path.resolve(process.cwd(), config.FS_FOLDER);

  try {
    // 1. Asegurar que la carpeta raíz de persistencia existe
    if (!fs.existsSync(baseDir)) {
      fs.mkdirSync(baseDir, { recursive: true });
    }

    // 2. Asegurar que existe cada subdirectorio y su _metadata.json
    for (const entity of ENTITIES) {
      const entityDir = path.join(baseDir, entity);
      
      if (!fs.existsSync(entityDir)) {
        fs.mkdirSync(entityDir, { recursive: true });
      }

      // El archivo de metadatos (usamos formato JSON como preferido)
      const metadataPath = path.join(entityDir, '_metadata.json');
      if (!fs.existsSync(metadataPath)) {
        const initialMetadata = {
          TOTAL_REGISTRIES: 0,
          LAST_INDEX: 0,
        };
        fs.writeFileSync(metadataPath, JSON.stringify(initialMetadata, null, 2), 'utf8');
      }
    }
  } catch (error) {
    console.error('Error al inicializar el almacenamiento FileSystem:', error);
  }
}

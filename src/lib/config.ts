import fs from 'fs';
import path from 'path';
import { AppConfig } from './types';

let cachedConfig: AppConfig | null = null;

/**
 * Carga la configuración del archivo config.json en la raíz del proyecto.
 * Incluye almacenamiento en caché y valores de fallback robustos.
 */
export function getConfig(): AppConfig {
  if (cachedConfig) {
    return cachedConfig;
  }

  const configPath = path.join(process.cwd(), 'config.json');
  try {
    if (fs.existsSync(configPath)) {
      const fileContent = fs.readFileSync(configPath, 'utf8');
      const parsed = JSON.parse(fileContent) as AppConfig;
      
      // Validaciones básicas de integridad
      if (!parsed.DATA_TYPE || !['FS', 'DB'].includes(parsed.DATA_TYPE)) {
        parsed.DATA_TYPE = 'FS';
      }
      if (!parsed.FS_FOLDER) {
        parsed.FS_FOLDER = './data_fs';
      }
      
      cachedConfig = parsed;
      return parsed;
    }
  } catch (error) {
    console.error('Error al cargar config.json, usando valores por defecto:', error);
  }

  // Fallback por defecto
  const fallback: AppConfig = {
    DATA_TYPE: 'FS',
    FS_FOLDER: './data_fs'
  };
  cachedConfig = fallback;
  return fallback;
}

/**
 * Permite invalidar la caché de configuración (útil para pruebas o cambios en caliente).
 */
export function invalidateConfigCache(): void {
  cachedConfig = null;
}

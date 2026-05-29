import { PrismaClient } from "@prisma/client";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import path from 'path';

const globalForPrisma = global as unknown as { prisma: PrismaClient };

let prismaInstance: PrismaClient | null = null;

/**
 * Obtiene la instancia única (Singleton) de PrismaClient de forma perezosa.
 * Solo se inicializa si realmente se llama (cuando DATA_TYPE es 'DB').
 */
export function getPrisma(): PrismaClient {
  if (prismaInstance) {
    return prismaInstance;
  }

  if (globalForPrisma.prisma) {
    prismaInstance = globalForPrisma.prisma;
    return prismaInstance;
  }

  try {
    // 1. Obtener la ruta absoluta del archivo de base de datos SQLite
    const dbPath = path.resolve(process.cwd(), "dev.db");
    
    // 2. Crear el adaptador de Prisma para SQLite pasándole la URL de conexión
    const adapter = new PrismaBetterSqlite3({
      url: `file:${dbPath}`
    });

    // 3. Crear el cliente inyectándole el adaptador
    prismaInstance = new PrismaClient({ adapter });

    if (process.env.NODE_ENV !== 'production') {
      globalForPrisma.prisma = prismaInstance;
    }

    return prismaInstance;
  } catch (error) {
    console.error("Error al inicializar Prisma con SQLite:", error);
    throw new Error("No se pudo conectar a la base de datos SQLite.");
  }
}

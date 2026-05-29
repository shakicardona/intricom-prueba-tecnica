import fs from 'fs';
import path from 'path';
import { getConfig } from '../../config';
import { EntityMetadata } from '../../types';
import { initFs } from './init';

export class BaseFsRepository<T extends { id: number; createdDate: string }> {
    protected folderPath: string;

    constructor(entityFolderName: string) {
        // Asegura que la estructura física de carpetas y metadatos existe al instanciar
        initFs();
        const config = getConfig();
        const baseDir = path.resolve(process.cwd(), config.FS_FOLDER);
        this.folderPath = path.join(baseDir, entityFolderName);
    }

    private getMetadataPath(): string {
        return path.join(this.folderPath, '_metadata.json');
    }

    protected getMetadata(): EntityMetadata {
        const metadataPath = this.getMetadataPath();
        if (!fs.existsSync(metadataPath)) {
            return { TOTAL_REGISTRIES: 0, LAST_INDEX: 0 };
        }
        const content = fs.readFileSync(metadataPath, 'utf8');
        return JSON.parse(content) as EntityMetadata;
    }

    protected saveMetadata(metadata: EntityMetadata): void {
        const metadataPath = this.getMetadataPath();
        fs.writeFileSync(metadataPath, JSON.stringify(metadata, null, 2), 'utf8');
    }

    async getAll(): Promise<T[]> {
        try {
            const files = fs.readdirSync(this.folderPath);
            const records: T[] = [];

            for (const file of files) {
                if (file === '_metadata.json' || !file.endsWith('.json')) {
                    continue;
                }
                const filePath = path.join(this.folderPath, file);
                const fileContent = fs.readFileSync(filePath, 'utf8');
                records.push(JSON.parse(fileContent) as T);
            }

            // Devolvemos ordenados por ID de menor a mayor
            return records.sort((a, b) => a.id - b.id);
        } catch (error) {
            console.error(`Error al listar registros en ${this.folderPath}:`, error);
            return [];
        }
    }

    async getById(id: number): Promise<T | null> {
        try {
            const filePath = path.join(this.folderPath, `${id}.json`);
            if (!fs.existsSync(filePath)) {
                return null;
            }
            const fileContent = fs.readFileSync(filePath, 'utf8');
            return JSON.parse(fileContent) as T;
        } catch (error) {
            console.error(`Error al obtener registro ${id} en ${this.folderPath}:`, error);
            return null;
        }
    }

    async create(data: T): Promise<T> {
        try {
            const metadata = this.getMetadata();
            metadata.LAST_INDEX += 1;
            metadata.TOTAL_REGISTRIES += 1;

            const newId = metadata.LAST_INDEX;
            const newRecord: T = {
                ...data,
                id: newId,
                createdDate: new Date().toISOString()
            };

            const filePath = path.join(this.folderPath, `${newId}.json`);
            fs.writeFileSync(filePath, JSON.stringify(newRecord, null, 2), 'utf8');

            this.saveMetadata(metadata);
            return newRecord;
        } catch (error) {
            console.error(`Error al crear registro en ${this.folderPath}:`, error);
            throw new Error(`No se pudo guardar el registro en el almacenamiento local.`);
        }
    }

    async update(id: number, data: T): Promise<T> {
        try {
            const filePath = path.join(this.folderPath, `${id}.json`);
            if (!fs.existsSync(filePath)) {
                throw new Error(`Registro con ID ${id} no encontrado.`);
            }

            const existingContent = fs.readFileSync(filePath, 'utf8');
            const existingRecord = JSON.parse(existingContent) as T;

            const updatedRecord: T = {
                ...data,
                id: existingRecord.id,
                createdDate: existingRecord.createdDate
            };

            fs.writeFileSync(filePath, JSON.stringify(updatedRecord, null, 2), 'utf8');
            return updatedRecord;
        } catch (error) {
            console.error(`Error al actualizar registro ${id} en ${this.folderPath}:`, error);
            throw new Error(`No se pudo actualizar el registro con ID ${id}.`);
        }
    }

    async delete(id: number): Promise<boolean> {
        try {
            const filePath = path.join(this.folderPath, `${id}.json`);
            if (!fs.existsSync(filePath)) {
                return false;
            }

            fs.unlinkSync(filePath);

            const metadata = this.getMetadata();
            metadata.TOTAL_REGISTRIES = Math.max(0, metadata.TOTAL_REGISTRIES - 1);
            this.saveMetadata(metadata);

            return true;
        } catch (error) {
            console.error(`Error al eliminar registro ${id} en ${this.folderPath}:`, error);
            return false;
        }
    }
}

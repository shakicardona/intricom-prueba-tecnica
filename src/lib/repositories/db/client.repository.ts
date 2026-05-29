import { getPrisma } from '../../prisma';
import { Client } from '../../types';
import { IClientRepository } from '../interfaces';

export class ClientDbRepository implements IClientRepository {
  async getAll(): Promise<Client[]> {
    const clients = await getPrisma().client.findMany();
    return clients.map((c: any) => ({
      ...c,
      createdDate: c.createdDate.toISOString(),
    }));
  }

  async getById(id: number): Promise<Client | null> {
    const c = await getPrisma().client.findUnique({ where: { id } });
    if (!c) return null;
    return {
      ...c,
      createdDate: c.createdDate.toISOString(),
    };
  }

  async create(client: Client): Promise<Client> {
    const c = await getPrisma().client.create({
      data: {
        name: client.name,
        address: client.address,
        phone: client.phone,
      },
    });
    return {
      ...c,
      createdDate: c.createdDate.toISOString(),
    };
  }

  async update(id: number, client: Client): Promise<Client> {
    const c = await getPrisma().client.update({
      where: { id },
      data: {
        name: client.name,
        address: client.address,
        phone: client.phone,
      },
    });
    return {
      ...c,
      createdDate: c.createdDate.toISOString(),
    };
  }

  async delete(id: number): Promise<boolean> {
    try {
      await getPrisma().client.delete({ where: { id } });
      return true;
    } catch {
      return false;
    }
  }
}

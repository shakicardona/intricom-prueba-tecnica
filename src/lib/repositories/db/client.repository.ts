import { prisma } from '../../prisma';
import { Client } from '../../types';
import { IClientRepository } from '../interfaces';

export class ClientDbRepository implements IClientRepository {
  async getAll(): Promise<Client[]> {
    const clients = await prisma.client.findMany();
    return clients.map((c: { createdDate: { toISOString: () => any; }; }) => ({
      ...c,
      createdDate: c.createdDate.toISOString(),
    }));
  }

  async getById(id: number): Promise<Client | null> {
    const c = await prisma.client.findUnique({ where: { id } });
    if (!c) return null;
    return {
      ...c,
      createdDate: c.createdDate.toISOString(),
    };
  }

  async create(client: Client): Promise<Client> {
    const c = await prisma.client.create({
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
    const c = await prisma.client.update({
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
      await prisma.client.delete({ where: { id } });
      return true;
    } catch {
      return false;
    }
  }
}

import { getPrisma } from '../../prisma';
import { Hotel } from '../../types';
import { IHotelRepository } from '../interfaces';

export class HotelDbRepository implements IHotelRepository {
    async getAll(): Promise<Hotel[]> {
        const hotels = await getPrisma().hotel.findMany();
        return hotels.map((h: any) => ({
            ...h,
            createdDate: h.createdDate.toISOString(),
        }));
    }

    async getById(id: number): Promise<Hotel | null> {
        const h = await getPrisma().hotel.findUnique({ where: { id } });
        if (!h) return null;
        return {
            ...h,
            createdDate: h.createdDate.toISOString(),
        };
    }

    async create(hotel: Hotel): Promise<Hotel> {
        const h = await getPrisma().hotel.create({
            data: {
                name: hotel.name,
                address: hotel.address,
            },
        });
        return {
            ...h,
            createdDate: h.createdDate.toISOString(),
        };
    }

    async update(id: number, hotel: Hotel): Promise<Hotel> {
        const h = await getPrisma().hotel.update({
            where: { id },
            data: {
                name: hotel.name,
                address: hotel.address,
            },
        });
        return {
            ...h,
            createdDate: h.createdDate.toISOString(),
        };
    }

    async delete(id: number): Promise<boolean> {
        try {
            await getPrisma().hotel.delete({ where: { id } });
            return true;
        } catch {
            return false;
        }
    }
}

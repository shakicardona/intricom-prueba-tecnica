import { getPrisma } from '../../prisma';
import { HotelBooking } from '../../types';
import { IHotelBookingRepository } from '../interfaces';

export class HotelBookingDbRepository implements IHotelBookingRepository {
    async getAll(): Promise<HotelBooking[]> {
        const bookings = await getPrisma().hotelBooking.findMany();
        return bookings.map((b: any) => ({
            ...b,
            createdDate: b.createdDate.toISOString(),
        }));
    }

    async getById(id: number): Promise<HotelBooking | null> {
        const b = await getPrisma().hotelBooking.findUnique({ where: { id } });
        if (!b) return null;
        return {
            ...b,
            createdDate: b.createdDate.toISOString(),
        };
    }

    async create(booking: HotelBooking): Promise<HotelBooking> {
        const b = await getPrisma().hotelBooking.create({
            data: {
                hotelId: Number(booking.hotelId),
                clientId: Number(booking.clientId),
                name: booking.name,
                address: booking.address,
            },
        });
        return {
            ...b,
            createdDate: b.createdDate.toISOString(),
        };
    }

    async update(id: number, booking: HotelBooking): Promise<HotelBooking> {
        const b = await getPrisma().hotelBooking.update({
            where: { id },
            data: {
                hotelId: Number(booking.hotelId),
                clientId: Number(booking.clientId),
                name: booking.name,
                address: booking.address,
            },
        });
        return {
            ...b,
            createdDate: b.createdDate.toISOString(),
        };
    }

    async delete(id: number): Promise<boolean> {
        try {
            await getPrisma().hotelBooking.delete({ where: { id } });
            return true;
        } catch {
            return false;
        }
    }
}

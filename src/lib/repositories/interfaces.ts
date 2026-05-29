import { Client, Hotel, HotelBooking } from "../types";


export interface IHotelRepository {
    getAll(): Promise<Hotel[]>
    getById(id: number): Promise<Hotel | null>
    create(hotel: Hotel): Promise<Hotel>
    update(id: number, hotel: Hotel): Promise<Hotel>
    delete(id: number): Promise<boolean>
}

export interface IClientRepository {
    getAll(): Promise<Client[]>
    getById(id: number): Promise<Client | null>
    create(client: Client): Promise<Client>
    update(id: number, client: Client): Promise<Client>
    delete(id: number): Promise<boolean>
}

export interface IHotelBookingRepository {
    getAll(): Promise<HotelBooking[]>
    getById(id: number): Promise<HotelBooking | null>
    create(booking: HotelBooking): Promise<HotelBooking>
    update(id: number, booking: HotelBooking): Promise<HotelBooking>
    delete(id: number): Promise<boolean>
}
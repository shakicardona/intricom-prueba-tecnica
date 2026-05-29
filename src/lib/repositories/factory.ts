import { getConfig } from '../config';
import { IClientRepository, IHotelRepository, IHotelBookingRepository } from './interfaces';
import { ClientFsRepository } from './fs/client.repository';
import { HotelFsRepository } from './fs/hotel.repository';
import { HotelBookingFsRepository } from './fs/booking.repository';
import { ClientDbRepository } from './db/client.repository';
import { HotelDbRepository } from './db/hotel.repository';
import { HotelBookingDbRepository } from './db/booking.repository';

class RepositoryFactory {
    private clientRepository: IClientRepository | null = null;
    private hotelRepository: IHotelRepository | null = null;
    private bookingRepository: IHotelBookingRepository | null = null;
    private activeType: string | null = null;

    /**
     * Comprueba si la configuración ha cambiado en caliente y resetea las instancias
     * de repositorios si es necesario para cargar el nuevo origen de datos.
     */
    private checkAndResetIfConfigChanged(): void {
        const config = getConfig();
        if (this.activeType !== config.DATA_TYPE) {
            this.clientRepository = null;
            this.hotelRepository = null;
            this.bookingRepository = null;
            this.activeType = config.DATA_TYPE;
        }
    }

    getClientRepository(): IClientRepository {
        this.checkAndResetIfConfigChanged();
        if (this.clientRepository) {
            return this.clientRepository;
        }

        if (this.activeType === 'DB') {
            this.clientRepository = new ClientDbRepository();
        } else {
            this.clientRepository = new ClientFsRepository();
        }
        return this.clientRepository;
    }

    getHotelRepository(): IHotelRepository {
        this.checkAndResetIfConfigChanged();
        if (this.hotelRepository) {
            return this.hotelRepository;
        }

        if (this.activeType === 'DB') {
            this.hotelRepository = new HotelDbRepository();
        } else {
            this.hotelRepository = new HotelFsRepository();
        }
        return this.hotelRepository;
    }

    getBookingRepository(): IHotelBookingRepository {
        this.checkAndResetIfConfigChanged();
        if (this.bookingRepository) {
            return this.bookingRepository;
        }

        if (this.activeType === 'DB') {
            this.bookingRepository = new HotelBookingDbRepository();
        } else {
            this.bookingRepository = new HotelBookingFsRepository();
        }
        return this.bookingRepository;
    }
}

export const repositoryFactory = new RepositoryFactory();

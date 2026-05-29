import { HotelBooking } from '../../types';
import { IHotelBookingRepository } from '../interfaces';
import { BaseFsRepository } from './base.repository';

export class HotelBookingFsRepository extends BaseFsRepository<HotelBooking> implements IHotelBookingRepository {
    constructor() {
        super('HotelBooking');
    }
}

import { Hotel } from '../../types';
import { IHotelRepository } from '../interfaces';
import { BaseFsRepository } from './base.repository';

export class HotelFsRepository extends BaseFsRepository<Hotel> implements IHotelRepository {
    constructor() {
        super('Hotel');
    }
}

import { Client } from '../../types';
import { IClientRepository } from '../interfaces';
import { BaseFsRepository } from './base.repository';

export class ClientFsRepository extends BaseFsRepository<Client> implements IClientRepository {
    constructor() {
        super('Client');
    }
}

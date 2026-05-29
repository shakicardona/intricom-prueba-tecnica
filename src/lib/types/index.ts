export interface Client {
  id: number;
  name: string;
  address: string;
  phone: string;
  createdDate: string;
}

export interface Hotel {
  id: number;
  name: string;
  address: string;
  createdDate: string;
}

export interface HotelBooking {
  id: number;
  hotelId: number;
  clientId: number;
  name: string;
  address: string;
  createdDate: string;
}

export interface EntityMetadata {
  TOTAL_REGISTRIES: number;
  LAST_INDEX: number;
}

export type DataType = 'FS' | 'DB';

export interface AppConfig {
  DATA_TYPE: DataType;
  FS_FOLDER: string;
}

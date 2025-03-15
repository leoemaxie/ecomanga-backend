import { Address } from 'src/entities';

export class GetAddressDto {
  id: number;
  createdAt: Date;
  updatedAt: Date;
  address: Address;
}

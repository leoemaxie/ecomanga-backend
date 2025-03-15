import { IsPostalCode, IsString } from 'class-validator';

export class CreateAddressDto {
  @IsString()
  street: string;

  @IsString()
  city: string;

  @IsString()
  state: string;

  @IsPostalCode('any')
  zip: string;

  @IsString()
  country: string;
}

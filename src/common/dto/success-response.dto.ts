import { ApiProperty } from '@nestjs/swagger';

export class MappedData<T> {
  @ApiProperty({
    description: 'The Data to be returned',
  })
  data: T;
}

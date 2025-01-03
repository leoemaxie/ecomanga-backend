import { ApiOkResponse, ApiProperty } from '@nestjs/swagger';

export class MappedData<T> {
  /**
   * The data to be returned
   * @example { "data": { "id": "1", "name": "John Doe" } }
   * @example { "data": { "id": "2", "name": "Jane Doe" } }
   */
  data: T;
}

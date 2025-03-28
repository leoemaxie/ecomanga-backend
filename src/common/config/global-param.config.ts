import { ParameterObject } from '@nestjs/swagger/dist/interfaces/open-api-spec.interface';

export function getGlobalApiHeaders(): ParameterObject[] {
  return [
    {
      in: 'header',
      name: 'x-rate-limit-limit',
      required: true,
      description: 'The number of requests allowed in the current time window.',
      schema: {
        type: 'integer',
        format: 'int32',
        default: 1500,
      },
    },
  ];
}

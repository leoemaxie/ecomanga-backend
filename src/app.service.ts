import { Injectable } from '@nestjs/common';
import { Request } from 'express';
import { Public } from './common/decorators/auth-metadata.decorator';

@Injectable()
@Public()
export class AppService {
  getStatus(): string {
    return 'ok';
  }

  getApi(req: Request) {
    return {
      api: {
        title: 'Ecomanga Backend API',
        version: '1.0.0',
        links: {
          author: 'Emmanuel Lafenwa',
          describedBy: req.protocol + '://' + req.get('host') + '/api',
        },
      },
      resources: {
        hints: {
          allow: ['GET', 'PUT', 'DELETE', 'PATCH'],
          formats: {
            'application/json': {},
          },
        },
      },
    };
  }
}

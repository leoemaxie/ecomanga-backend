import { Controller, Get, Req } from '@nestjs/common';
import { AppService } from './app.service';
import { Public } from './common/decorators/auth-metadata.decorator';

@Public()
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getApi(@Req() req): any {
    return this.appService.getApi(req);
  }

  @Get('status')
  getStatus(): string {
    return this.appService.getStatus();
  }
}

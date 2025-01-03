import { Controller, Get, Req } from '@nestjs/common';
import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import { AppService } from './app.service';
import { Public } from './common/decorators/auth-metadata.decorator';

@Controller()
@Public()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  @ApiOperation({ summary: 'Gets a short summary and description of the API' })
  getApi(@Req() req): any {
    return this.appService.getApi(req);
  }

  @Get('status')
  @ApiOperation({ summary: 'Get the status of the application' })
  @ApiOkResponse({ example: 'ok' })
  getStatus(): string {
    return this.appService.getStatus();
  }
}

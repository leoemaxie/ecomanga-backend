import { AppService } from './app.service';
export declare class AppController {
    private readonly appService;
    constructor(appService: AppService);
    getApi(req: any): any;
    getStatus(): string;
}

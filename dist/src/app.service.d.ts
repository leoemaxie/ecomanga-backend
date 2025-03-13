import { Request } from 'express';
export declare class AppService {
    getStatus(): string;
    getApi(req: Request): {
        api: {
            title: string;
            version: string;
            links: {
                author: string;
                describedBy: string;
            };
        };
        resources: {
            hints: {
                allow: string[];
                formats: {
                    'application/json': {};
                };
            };
        };
    };
}

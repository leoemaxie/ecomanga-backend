import { Base } from './base.entity';
import { User } from './user.entity';
export declare class Badge extends Base {
    name: string;
    icon?: string;
    description: string;
    issuer: User;
    constructor(dto: Partial<Badge>);
}

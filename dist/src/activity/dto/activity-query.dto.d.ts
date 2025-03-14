import { Priority, TimePeriod } from 'src/common/constants';
import { BaseQueryDto } from 'src/common/dto';
export declare class GetActivityQueryDto extends BaseQueryDto {
    name?: string;
    priority?: Priority;
    createdAt?: Date;
    period?: TimePeriod;
}
declare const DeleteActivityQueryDto_base: import("@nestjs/common").Type<Pick<GetActivityQueryDto, "priority" | "period">>;
export declare class DeleteActivityQueryDto extends DeleteActivityQueryDto_base {
}
export {};

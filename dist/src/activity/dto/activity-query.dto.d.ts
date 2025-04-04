import { Priority } from 'src/common/constants';
import { BaseQueryDto } from 'src/common/dto';
export declare class GetActivityQueryDto extends BaseQueryDto {
    name?: string;
    priority?: Priority;
}
declare const DeleteActivityQueryDto_base: import("@nestjs/common").Type<Pick<GetActivityQueryDto, "from" | "to" | "lastDays" | "fromTime" | "toTime" | "dateField" | "priority">>;
export declare class DeleteActivityQueryDto extends DeleteActivityQueryDto_base {
}
export {};

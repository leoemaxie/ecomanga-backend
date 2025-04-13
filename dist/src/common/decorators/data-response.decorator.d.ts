import { Type } from '@nestjs/common';
export declare function ApiDataResponse<TModel extends Type<any>>(model: TModel, options?: {
    status?: number;
}): <TFunction extends Function, Y>(target: TFunction | object, propertyKey?: string | symbol, descriptor?: TypedPropertyDescriptor<Y>) => void;
export declare function ResponseHeaders(): MethodDecorator & ClassDecorator;

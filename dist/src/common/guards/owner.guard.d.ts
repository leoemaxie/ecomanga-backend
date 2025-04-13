import { ExecutionContext, CanActivate } from '@nestjs/common';
export declare class OwnerGuard implements CanActivate {
    canActivate(context: ExecutionContext, checkSelf?: boolean): boolean;
}

import { ExecutionContext, Injectable, CanActivate } from '@nestjs/common';

/**
 * Guard to check if the user is the owner of the resource.
 * 
 * @remarks
 * This guard is useful when you want to allow the user to perform some actions on their own resources.
 * For example, only the owner of a post can delete it, but an owner cannot like their own post.
 * 
 * @param context - The execution context which provides access to the request.
 * @param checkSelf - A boolean flag to determine the ownership check logic.
 *                    If true, the guard checks if the user is the owner of the resource.
 *                    If false, the guard checks if the user is not the owner of the resource.
 *                    Default is true.
 * 
 * @returns A boolean indicating whether the user is authorized to access the resource.
 */
@Injectable()
export class OwnerGuard implements CanActivate {
  canActivate(context: ExecutionContext, checkSelf = true): boolean {
    const request = context.switchToHttp().getRequest();
    const { user } = request;
    const { userId } = request.params;

    if (!user) return false;
    return checkSelf ? user.id === userId : user.id !== userId;
  }
}

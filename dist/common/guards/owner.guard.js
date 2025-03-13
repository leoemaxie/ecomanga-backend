"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "OwnerGuard", {
    enumerable: true,
    get: function() {
        return OwnerGuard;
    }
});
const _common = require("@nestjs/common");
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for(var i = decorators.length - 1; i >= 0; i--)if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
let OwnerGuard = class OwnerGuard {
    canActivate(context, checkSelf = true) {
        const request = context.switchToHttp().getRequest();
        const { user } = request;
        const { userId } = request.params;
        if (!user) return false;
        return checkSelf ? user.id === userId : user.id !== userId;
    }
};
OwnerGuard = _ts_decorate([
    (0, _common.Injectable)()
], OwnerGuard);

//# sourceMappingURL=owner.guard.js.map
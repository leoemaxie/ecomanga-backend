"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    AuthGuard: function() {
        return _authguard.AuthGuard;
    },
    OwnerGuard: function() {
        return _ownerguard.OwnerGuard;
    },
    RolesGuard: function() {
        return _rolesguard.RolesGuard;
    }
});
const _authguard = require("./auth.guard");
const _rolesguard = require("./roles.guard");
const _ownerguard = require("./owner.guard");

//# sourceMappingURL=index.js.map
"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "UserController", {
    enumerable: true,
    get: function() {
        return UserController;
    }
});
const _common = require("@nestjs/common");
const _swagger = require("@nestjs/swagger");
const _decorators = require("../common/decorators");
const _entities = require("../entities");
const _userservice = require("./user.service");
const _dto = require("./dto");
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for(var i = decorators.length - 1; i >= 0; i--)if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
function _ts_metadata(k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
}
function _ts_param(paramIndex, decorator) {
    return function(target, key) {
        decorator(target, key, paramIndex);
    };
}
let UserController = class UserController {
    updateProfile(id, user, updateUserDto) {
        return this.userService.update(id, user, updateUserDto);
    }
    remove(id, user) {
        return this.userService.remove(id, user);
    }
    findAll(query) {
        return this.userService.findAll(query);
    }
    findOne(id) {
        return this.userService.findOne(id);
    }
    constructor(userService){
        this.userService = userService;
    }
};
_ts_decorate([
    (0, _common.Patch)(':id'),
    (0, _swagger.ApiOperation)({
        summary: 'Update a user'
    }),
    (0, _decorators.ApiDataResponse)(_dto.GetUserDto),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_param(1, (0, _decorators.User)()),
    _ts_param(2, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _entities.User === "undefined" ? Object : _entities.User,
        typeof _dto.UpdateUserDto === "undefined" ? Object : _dto.UpdateUserDto
    ]),
    _ts_metadata("design:returntype", void 0)
], UserController.prototype, "updateProfile", null);
_ts_decorate([
    (0, _common.Delete)(':id'),
    (0, _decorators.NoContent)({
        summary: 'Delete a user',
        description: 'User deleted successfully'
    }),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_param(1, (0, _decorators.User)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _entities.User === "undefined" ? Object : _entities.User
    ]),
    _ts_metadata("design:returntype", void 0)
], UserController.prototype, "remove", null);
_ts_decorate([
    (0, _common.Get)(),
    (0, _swagger.ApiOperation)({
        summary: 'Get all users'
    }),
    (0, _decorators.ApiPaginatedResponse)(_dto.ListUserDto),
    _ts_param(0, (0, _common.Query)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.UserQueryDto === "undefined" ? Object : _dto.UserQueryDto
    ]),
    _ts_metadata("design:returntype", void 0)
], UserController.prototype, "findAll", null);
_ts_decorate([
    (0, _common.Get)(':id'),
    (0, _swagger.ApiOperation)({
        summary: 'Get a user'
    }),
    (0, _decorators.ApiDataResponse)(_dto.GetUserDto),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", void 0)
], UserController.prototype, "findOne", null);
UserController = _ts_decorate([
    (0, _common.Controller)('users'),
    (0, _swagger.ApiBearerAuth)(),
    (0, _decorators.ApiException)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _userservice.UserService === "undefined" ? Object : _userservice.UserService
    ])
], UserController);

//# sourceMappingURL=user.controller.js.map
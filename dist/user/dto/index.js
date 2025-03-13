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
    CreateUserDto: function() {
        return _createuserdto.CreateUserDto;
    },
    GetUserDto: function() {
        return _getuserdto.GetUserDto;
    },
    ListUserDto: function() {
        return _listuserdto.ListUserDto;
    },
    UpdateUserDto: function() {
        return _updateuserdto.UpdateUserDto;
    },
    UserQueryDto: function() {
        return _userquerydto.UserQueryDto;
    }
});
const _createuserdto = require("./create-user.dto");
const _getuserdto = require("./get-user.dto");
const _updateuserdto = require("./update-user.dto");
const _listuserdto = require("./list-user.dto");
const _userquerydto = require("./user-query.dto");

//# sourceMappingURL=index.js.map
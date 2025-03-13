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
    CommunityQueryDto: function() {
        return _communityquerydto.CommunityQueryDto;
    },
    CreateCommunityDto: function() {
        return _createcommunitydto.CreateCommunityDto;
    },
    GetCommunityDto: function() {
        return _getcommunitydto.GetCommunityDto;
    },
    ListCommunityDto: function() {
        return _listcommunitydto.ListCommunityDto;
    },
    UpdateCommunityDto: function() {
        return _updatecommunitydto.UpdateCommunityDto;
    }
});
const _createcommunitydto = require("./create-community.dto");
const _updatecommunitydto = require("./update-community.dto");
const _communityquerydto = require("./community-query.dto");
const _listcommunitydto = require("./list-community.dto");
const _getcommunitydto = require("./get-community.dto");

//# sourceMappingURL=index.js.map
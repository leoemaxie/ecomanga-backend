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
    BadRequest: function() {
        return _errordtots.BadRequest;
    },
    BaseQueryDto: function() {
        return _basequerydto.BaseQueryDto;
    },
    Conflict: function() {
        return _errordtots.Conflict;
    },
    FileUploadDto: function() {
        return _fileuploaddto.FileUploadDto;
    },
    FileUploadResponseDto: function() {
        return _fileuploaddto.FileUploadResponseDto;
    },
    Forbidden: function() {
        return _errordtots.Forbidden;
    },
    InternalServerError: function() {
        return _errordtots.InternalServerError;
    },
    MappedData: function() {
        return _successresponsedto.MappedData;
    },
    PaginatedResponseDto: function() {
        return _paginationdto.PaginatedResponseDto;
    },
    Pagination: function() {
        return _paginationdto.Pagination;
    },
    PaginationQueryDto: function() {
        return _paginationdto.PaginationQueryDto;
    },
    SearchQueryDto: function() {
        return _searchquerydto.SearchQueryDto;
    },
    Unauthorized: function() {
        return _errordtots.Unauthorized;
    }
});
const _errordtots = require("./error.dto.ts");
const _paginationdto = require("./pagination.dto");
const _successresponsedto = require("./success-response.dto");
const _fileuploaddto = require("./file-upload.dto");
const _basequerydto = require("./base-query.dto");
const _searchquerydto = require("./search-query.dto");

//# sourceMappingURL=index.js.map
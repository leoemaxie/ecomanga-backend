"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Conflict = exports.InternalServerError = exports.NotFound = exports.Forbidden = exports.Unauthorized = exports.BadRequest = void 0;
const openapi = require("@nestjs/swagger");
class BadRequest {
    statusCode = 400;
    message;
    error;
    static _OPENAPI_METADATA_FACTORY() {
        return { statusCode: { required: true, type: () => Number, description: "The status code of the error", default: 400 }, message: { required: true, type: () => Object, description: "The error message. Returns an array of strings if the error is a validation error." }, error: { required: true, type: () => String, description: "The error name" } };
    }
}
exports.BadRequest = BadRequest;
class Unauthorized {
    message = 'Unauthorized';
    statusCode = 401;
    static _OPENAPI_METADATA_FACTORY() {
        return { message: { required: true, type: () => String, default: "Unauthorized" }, statusCode: { required: true, type: () => Number, default: 401 } };
    }
}
exports.Unauthorized = Unauthorized;
class Forbidden {
    message = 'Forbidden';
    statusCode = 403;
    static _OPENAPI_METADATA_FACTORY() {
        return { message: { required: true, type: () => String, default: "Forbidden" }, statusCode: { required: true, type: () => Number, default: 403 } };
    }
}
exports.Forbidden = Forbidden;
class NotFound {
    message = 'Not Found';
    statusCode = 404;
    static _OPENAPI_METADATA_FACTORY() {
        return { message: { required: true, type: () => String, default: "Not Found" }, statusCode: { required: true, type: () => Number, default: 404 } };
    }
}
exports.NotFound = NotFound;
class InternalServerError {
    message = 'Internal Server Error';
    statusCode = 500;
    static _OPENAPI_METADATA_FACTORY() {
        return { message: { required: true, type: () => String, default: "Internal Server Error" }, statusCode: { required: true, type: () => Number, default: 500 } };
    }
}
exports.InternalServerError = InternalServerError;
class Conflict {
    message = 'Conflict';
    statusCode = 400;
    error;
    static _OPENAPI_METADATA_FACTORY() {
        return { message: { required: true, type: () => String, default: "Conflict" }, statusCode: { required: true, type: () => Number, default: 400 }, error: { required: true, type: () => String, description: "The error name" } };
    }
}
exports.Conflict = Conflict;
//# sourceMappingURL=error.dto.ts.js.map
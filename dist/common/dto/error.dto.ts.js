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
        return BadRequest;
    },
    Conflict: function() {
        return Conflict;
    },
    Forbidden: function() {
        return Forbidden;
    },
    InternalServerError: function() {
        return InternalServerError;
    },
    NotFound: function() {
        return NotFound;
    },
    Unauthorized: function() {
        return Unauthorized;
    }
});
let BadRequest = class BadRequest {
    constructor(){
        /**
   * The status code of the error
   */ this.statusCode = 400;
    }
};
let Unauthorized = class Unauthorized {
    constructor(){
        this.message = 'Unauthorized';
        this.statusCode = 401;
    }
};
let Forbidden = class Forbidden {
    constructor(){
        this.message = 'Forbidden';
        this.statusCode = 403;
    }
};
let NotFound = class NotFound {
    constructor(){
        this.message = 'Not Found';
        this.statusCode = 404;
    }
};
let InternalServerError = class InternalServerError {
    constructor(){
        this.message = 'Internal Server Error';
        this.statusCode = 500;
    }
};
let Conflict = class Conflict {
    constructor(){
        this.message = 'Conflict';
        this.statusCode = 400;
    }
};

//# sourceMappingURL=error.dto.ts.js.map
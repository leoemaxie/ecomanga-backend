export declare class BadRequest {
    statusCode: number;
    message: string | string[];
    error: string;
}
export declare class Unauthorized {
    message: string;
    statusCode: number;
}
export declare class Forbidden {
    message: string;
    statusCode: number;
}
export declare class NotFound {
    message: string;
    statusCode: number;
}
export declare class InternalServerError {
    message: string;
    statusCode: number;
}
export declare class Conflict {
    message: string;
    statusCode: number;
    error: string;
}

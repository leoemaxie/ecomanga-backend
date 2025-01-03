export class BadRequest {
  /**
   * The status code of the error
   */
  statusCode: number = 400;

  /**
   * The error message. Returns an array of strings if the error is a validation error.
   */
  message: string | string[];

  /**
   * The error name
   */
  error: string;
}

export class Unauthorized {
  message: string = 'Unauthorized';
  statusCode: number = 401;
}

export class Forbidden {
  message: string = 'Forbidden';
  statusCode: number = 403;
}

export class NotFound {
  message: string = 'Not Found';
  statusCode: number = 404;
}

export class InternalServerError {
  message: string = 'Internal Server Error';
  statusCode: number = 500;
}

export class Conflict {
  message: string = 'Conflict';
  statusCode: number = 400;

  /**
   * The error name
   */
  error: string;
}

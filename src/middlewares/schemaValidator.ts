import type { NextFunction, Request, Response } from "express";
import { Schema } from "jsonschema";
import Ajv from "ajv";

const schemaValidator = ( schema: Schema ) => (request: Request, response: Response, next: NextFunction) => {
    const ajv = new Ajv({allErrors: true});
    const validate = ajv.compile(schema);

    validate(request.body)? next() : response.status(400).json(validate.errors);
}

export default schemaValidator;
const createProjectSchema = {
    type: "object",
    properties: {
        name: {
            type: "string",
            minLength: 1,
            maxLength: 120
        },
        description: {
            type: ["string", "null"],
            maxLength: 250
        },
        author_id: {
            type: "integer",
            minimum: 1
        },
        language: {
            type: "string",
            maxLength: 5,
            default: "en-US"
        }
    },
    required: [ "name" ],
    additionalProperties: false
};

export default createProjectSchema;
const createUserSchema = {
    $id: "authUser",
    type: "object",
    properties: {
        username: { type: "string" },
        email: { type: "string" },
        password: { type: "string" },
    },
    required: ["password"],
    additionalProperties: false
}

export default createUserSchema;
const createUserSchema = {
    $id: "createUser",
    type: "object",
    properties: {
        name: { type: "string" },
        username: { type: "string" },
        email: { type: "string" },
        avatar: { type: "string" },
        bio: { type: "string" },
        password_hash: { type: "string" },
        password: { type: "string" },
    },
    required: ["name", "username", "email", "password"],
    additionalProperties: false
}

export default createUserSchema;
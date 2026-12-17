import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

const jwtverify = async (request: Request, response: Response, next: NextFunction) => {
    const authHeader = request.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return response.status(401).json({ message: "Token not provided" });
    }
    const token = authHeader.split(" ")[1];
    try {
        const payload = jwt.verify(token, process.env.BCRYPT_HASH);
        if (typeof payload === "string") return response.status(401).json({ message: "Invalid token" });
        request.payload = payload;
        next();
    } catch (error) {
        return response.status(401).json({ message: "Invalid token" });
    }
}

export default jwtverify;
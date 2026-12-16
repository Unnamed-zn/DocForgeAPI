import "express";
import type { JwtPayload } from "jsonwebtoken";

declare global {
    namespace Express {
        interface Request {
            payload?: JwtPayload | string;
        }
    }
}
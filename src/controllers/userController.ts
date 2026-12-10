import type { Repository } from "typeorm";
import database from "../database/database.ts"
import { User } from "../models/User.ts";
import type { Request, Response } from "express";
import { QueryFailedError } from "typeorm";
import bcrypt from "bcrypt";

class userController {
    private user: Repository<User>;

    constructor() {
        this.user = database.getDataSource().getRepository(User);
    }

    async insert(request: Request, response: Response) {
        const { username, email } = request.body;
        const verifyUser = await this.user.findOneBy([ {username}, {email} ]);

        if (verifyUser) {
            return response.status(409).json({ "fail": "username or email address already in use" });
        }

        try {
            const userData = request.body;
            userData.password_hash = await bcrypt.hash(userData.password, 8);
            delete userData.password;
            const newUser = this.user.create(userData);
            await this.user.save(newUser);
            return response.status(201).json({ "ok": "User created" });
        } catch (error) {
            if (error instanceof QueryFailedError) {
                console.error("Database query error: "+error.message)
                console.error("Driver details: "+error.driverError)
            }
            throw error;
        }
    }
}

export default new userController();
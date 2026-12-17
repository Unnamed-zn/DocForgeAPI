import type { Repository } from "typeorm";
import database from "../database/database.ts"
import { User } from "../models/User.ts";
import type { Request, Response } from "express";
import { QueryFailedError } from "typeorm";
import bcrypt from "bcrypt";
import Crypt from "../utils/Crypt.ts";
import jwt from "jsonwebtoken";

class UserController {
    private User: Repository<User>;

    constructor() {
        this.User = database.getDataSource().getRepository(User);
    }

    async insert(request: Request, response: Response) {
        const { username, email } = request.body;
        const verifyUser = await this.User.findOneBy([ {username: username}, {email: email} ]);

        if (verifyUser) {
            return response.status(409).json({ "fail": "username or email address already in use" });
        }

        try {
            const userData = request.body;
            userData.password_hash = await bcrypt.hash(userData.password, 8);
            delete userData.password;
            const newUser = this.User.create(userData);
            await this.User.save(newUser);
            return response.status(201).json({ "ok": "User created" });
        } catch (error) {
            if (error instanceof QueryFailedError) {
                console.error("Database query error: "+error.message)
                console.error("Driver details: "+error.driverError)
            }
            throw error;
        }
    }

    async authenticate(request: Request, response: Response) {
        const { email, username, password } = request.body;

        const whereClause = email? {email: email} : (username? {username: username} : undefined);

        const user = await this.User.findOneBy([ whereClause ]);

        if (!user) return response.status(400).json({"error": "Email, username or password incorrect"});
        if (!await user.checkPassword(password)) return response.status(400).json({"error": "Email, username or password incorrect"});

        const crypt = new Crypt();
        const { encryptedData, authTag, iv } = crypt.encrypt(user.id.toString());
        const id = `${encryptedData}:${authTag}:${iv}`;

        const token = jwt.sign({id: id}, process.env.BCRYPT_HASH, { expiresIn: "7d" });

        return response.status(200).json({id: id, token: token});
    }

    async verifyUserById(id: number) {
        const user = await this.User.findOneBy([{id: id}]);

        return user? true : false;
    }
}

export default new UserController();
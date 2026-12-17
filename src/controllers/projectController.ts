import type { Repository } from "typeorm";
import database from "../database/database.ts"
import { Project } from "../models/Project.ts";
import { Request, Response } from "express";
import Crypt from "../utils/Crypt.ts";
import userController from "./userController.ts";

class ProjectController {
    private Project: Repository<Project>;

    constructor() {
        this.Project = database.getDataSource().getRepository(Project);
    }

    async createProject(request: Request, response: Response) {
        const [encryptedData, authTag, iv] = request.payload.id.split(":");
        let id;
        try {
            const crypt = new Crypt();
            id = Number.parseInt(crypt.decrypt(encryptedData, authTag, iv));
        } catch (error) {
            return response.status(500).json({ message: "Some data cannot be proccessed by the server" });
        }

        if (!userController.verifyUserById(id)) return response.status(404).json({message: "User not found"});

        const { name, description, defaultOutputFormat, pageSize, margins, language } = request.body;

        try {
            
        } catch (error) {

        }
    }
}

export default new ProjectController();
import type { DeepPartial, Repository } from "typeorm";
import database from "../database/database.ts"
import { Project } from "../models/Project.ts";
import { Request, Response } from "express";
import Crypt from "../utils/Crypt.ts";
import userController from "./userController.ts";
import projectMemberController from "./projectMemberController.ts";

class ProjectController {
    private Project: Repository<Project>;

    constructor() {
        this.Project = database.getDataSource().getRepository(Project);
    }

    async createProject(request: Request, response: Response) {
        const [encryptedData, authTag, iv] = request.payload.id.split(":");
        const crypt = new Crypt();
        const id = Number.parseInt(crypt.decrypt(encryptedData, authTag, iv ));

        if (!await userController.verifyUserById(id)) return response.status(404).json({ message: "User not found" });

        const projectData: DeepPartial<Project> = request.body;
        projectData.author_id = id;

        try {
            const newProject = this.Project.create(projectData);
            const savedProject = await this.Project.save(newProject);
            projectMemberController.setProjectOwner(savedProject.id, id);
            return response.status(201).json({ message: "created" });
        } catch (error) {
            return response.status(500).json({ message: "Some data cannot be proccessed by the server" });
        }
    }
}

export default new ProjectController();
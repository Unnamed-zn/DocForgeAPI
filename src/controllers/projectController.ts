import type { Repository } from "typeorm";
import database from "../database/database.ts"
import { Project } from "../models/Project.ts";
import { Request, Response } from "express";
import Crypt from "../utils/Crypt.ts";

class ProjectController {
    private Project: Repository<Project>;

    constructor() {
        this.Project = database.getDataSource().getRepository(Project);
    }

    insertProject(request: Request, response: Response) {
        const [encryptedData, iv, authTag] = request.payload.id.split(":");

        const { name, description, defaultOutputFormat, pageSize, margins, language } = request.body;
    }
}

export default new ProjectController();
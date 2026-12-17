import type { Repository } from "typeorm";
import database from "../database/database.ts"
import { ProjectMember } from "../models/ProjectMember.ts";

class ProjectMemberController {
    private ProjectMember: Repository<ProjectMember>;

    constructor() {
        this.ProjectMember = database.getDataSource().getRepository(ProjectMember);
    }
}

export default new ProjectMemberController();
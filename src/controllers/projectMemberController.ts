import type { Repository } from "typeorm";
import database from "../database/database.ts"
import { ProjectMember, userRole } from "../models/ProjectMember.ts";

class ProjectMemberController {
    private ProjectMember: Repository<ProjectMember>;

    constructor() {
        this.ProjectMember = database.getDataSource().getRepository(ProjectMember);
    }

    async setProjectOwner(project_id: number, user_id: number) {
        try {
            const projectOwnerData = {
                role: userRole.OWNER,
                project: {id: project_id},
                user: {id: user_id}
            }
            const projectOwner = this.ProjectMember.create(projectOwnerData);
            await this.ProjectMember.save(projectOwner);
        } catch (error) {
            console.log(error);
        }
    }
}

export default new ProjectMemberController();
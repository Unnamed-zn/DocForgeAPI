import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, Unique } from "typeorm";
import { User } from "./User.ts";
import { Project } from "./Project.ts";

export enum ProjectRole {
    OWNER = "owner",
    ADMIN = "admin",
    EDITOR = "editor",
    VIEWER = "viewer",
}

@Entity("project_members")
@Unique(["project", "user"])
export class ProjectMember {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: "enum", enum: ProjectRole, default: ProjectRole.VIEWER })
    role: ProjectRole;

    @CreateDateColumn({ type: "datetime" })
    joined_at: Date;
    
    @ManyToOne(() => Project, project => project.members, { onDelete: "CASCADE" })
    project: Project;

    @ManyToOne(() => User, user => user.projectMemberships, { onDelete: "CASCADE" })
    user: User;

}
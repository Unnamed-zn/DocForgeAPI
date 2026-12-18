import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, Unique, JoinColumn } from "typeorm";
import { User } from "./User.ts";
import { Project } from "./Project.ts";

export enum userRole {
    OWNER = "owner",
    ADMIN = "admin",
    EDITOR = "editor",
    VIEWER = "viewer"
}

@Entity("project_member")
@Unique(["project", "user"])
export class ProjectMember {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: "enum", enum: userRole, default: "viewer" })
    role: userRole;

    @CreateDateColumn({ type: "datetime" })
    joined_at: Date;

    @ManyToOne(() => Project, project => project.members, { onDelete: "CASCADE" })
    @JoinColumn({
        name: "project",
        referencedColumnName: "id"
    })
    project: Project;

    @ManyToOne(() => User, user => user.projectMemberships, { onDelete: "CASCADE" })
    @JoinColumn({
        name: "user",
        referencedColumnName: "id"
    })
    user: User;

}
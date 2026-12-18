import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, Unique, JoinColumn } from "typeorm";
import { User } from "./User.ts";
import { Project } from "./Project.ts";

@Entity("project_member")
@Unique(["project", "user"])
export class ProjectMember {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: "string", default: "viewer" })
    role: string;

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
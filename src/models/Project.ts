import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToMany, JoinTable, OneToMany } from "typeorm";
import { User } from "./User";
import { Pattern } from "./Pattern";
import { ProjectMember } from "./ProjectMember";

@Entity("projects")
export class Project {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({
        type: "varchar",
        length: 120,
        nullable: false
    })
    name: string;

    @Column({
        type: "varchar",
        length: 250,
        nullable: true,
        default: null
    })
    description: string;

    @CreateDateColumn({
        type: "datetime",
        nullable: true
    })
    created_at: Date;

    @UpdateDateColumn({
        type: "datetime",
        nullable: true
    })
    last_update: Date;

    @Column({
        type: "datetime",
        nullable: true
    })
    last_access: Date;

    @Column({
        type: "datetime",
        nullable: true,
        default: null
    })
    deleted_at: Date;

    @Column({
        type: "int",
        nullable: false
    })
    author_id: number;

    @OneToMany(() => ProjectMember, projectMember => projectMember.project)
    members: ProjectMember[]

    @ManyToMany(()=> Pattern, pattern => pattern.project, { onDelete: "CASCADE" })
    @JoinTable({
        name: "project_patterns",
        joinColumn: { name: "project_id", referencedColumnName: "id" },
        inverseJoinColumn: { name: "pattern_id", referencedColumnName: "id" }
    })
    patterns: Pattern[]

    @Column({
        type: "varchar",
        length: 5,
        default: "en-US"
    })
    language: string;
}

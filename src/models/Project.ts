import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToMany, ManyToOne, JoinTable } from "typeorm";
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
        type: "datetime"
    })
    created_at: Date;

    @UpdateDateColumn({
        type: "datetime",
        nullable: true
    })
    last_update: Date;

    @Column({
        type: "datetime"
    })
    last_access: Date;

    @Column({
        type: "datetime",
        nullable: true,
        default: null
    })
    deleted_at: Date;

    @Column({
        type: "enum",
        enum: ["pdf"],
        default: "pdf"
    })
    default_output_format: "pdf";

    @Column({
        type: "int",
        nullable: false
    })
    author_id: number;

    @ManyToOne(() => ProjectMember, projectMember => projectMember.project)
    members: User[]

    @ManyToMany(()=> Pattern, pattern => pattern.project, { onDelete: "CASCADE" })
    @JoinTable({
        name: "project_patterns",
        joinColumn: { name: "project_id", referencedColumnName: "id" },
        inverseJoinColumn: { name: "pattern_id", referencedColumnName: "id" }
    })
    patterns: Pattern[]

    @Column({
        type: "varchar",
        length: 9,
        default: "2480x3508"
    })
    page_size: string;

    @Column({
        type: "varchar",
        length: 15,
        default: "354x236x354x236"
    })
    margins: string;

    @Column({
        type: "varchar",
        length: 5,
        default: "en-US"
    })
    language: string;
}

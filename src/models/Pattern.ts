import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToMany } from "typeorm";
import { User } from "./User";
import { Project } from "./Project";

@Entity("patterns")
export class Pattern {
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
        length: 15,
        nullable: false
    })
    marker: string;

    @Column({
        type: "enum",
        enum: ["left", "center", "right"],
        default: "left"
    })
    justify: "left" | "center" | "right";

    @Column({
        type: "varchar",
        length: 120,
        default: "Arial"
    })
    font_family: string;

    @Column({
        type: "int",
        default: 12
    })
    font_size: number;

    @Column({
        type: "boolean",
        default: false
    })
    font_bold: boolean;

    @Column({
        type: "boolean",
        default: false
    })
    font_italic: boolean;

    @Column({
        type: "int",
        default: 10
    })
    space_after: number;

    @Column({
        type: "int",
        default: 10
    })
    space_before: number;

    @Column({
        type: "varchar",
        length: 7,
        default: "#000000"
    })
    color: string;

    @Column({
        type: "boolean",
        default: false
    })
    public: boolean;

    @Column({
        type: "int",
        nullable: false
    })
    author_id: number;

    @ManyToMany(()=> User, user => user.patterns)
    users: User[];

    @ManyToMany(() => Project, project => project.patterns)
    project: Project[];

    @CreateDateColumn({
        type: "datetime"
    })
    created_at: Date;

    @UpdateDateColumn({
        type: "datetime",
        nullable: true
    })
    last_update: Date;
}

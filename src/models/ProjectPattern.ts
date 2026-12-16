import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from "typeorm";

@Entity("projects_patterns")
export class ProjectPattern {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({
        type: "int",
        nullable: false
    })
    project_id: number;

    @Column({
        type: "int",
        nullable: false
    })
    pattern_id: number;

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

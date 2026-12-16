import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from "typeorm";

@Entity("users_projects")
export class UserProject {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({
        type: "int",
        nullable: false
    })
    user_id: number;

    @Column({
        type: "int",
        nullable: false
    })
    project_id: number;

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

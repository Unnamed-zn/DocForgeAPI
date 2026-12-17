import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, JoinTable, OneToMany, ManyToMany } from "typeorm";
import bcrypt from "bcrypt";
import { Project } from "./Project";
import { Pattern } from "./Pattern";
import { ProjectMember } from "./ProjectMember";

@Entity("users")
export class User {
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
        length: 120,
        nullable: false,
        unique: true
    })
    username: string;

    @Column({
        type: "varchar",
        length: 120,
        nullable: false,
        unique: true
    })
    email: string;

    @Column({
        type: "varchar",
        length: 120,
        nullable: true
    })
    avatar: string;

    @Column({
        type: "varchar",
        length: 250,
        nullable: true
    })
    bio: string;

    @Column({
        type: "varchar",
        length: 60,
        nullable: true
    })
    gender: string;

    @OneToMany(() => ProjectMember, projectMember => projectMember.user)
    projectMemberships?: ProjectMember[];

    @ManyToMany(() => Pattern, pattern => pattern.users, {onDelete: "CASCADE"})
    @JoinTable({
        name: 'user_patterns',
        joinColumn: { name: "user_id", referencedColumnName: "id" },
        inverseJoinColumn: { name: "pattern_id", referencedColumnName: "id" }
    })
    patterns?: Pattern[];

    @Column({
        type: "varchar",
        length: 120,
        nullable: false
    })
    password_hash: string;

    @CreateDateColumn({
        type: "date"
    })
    created_at: Date;

    @UpdateDateColumn({
        type: "date",
        nullable: true
    })
    last_update: Date;

    async checkPassword(password: string):Promise<boolean> {
        return await bcrypt.compare(password, this.password_hash);
    }
}
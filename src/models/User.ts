import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from "typeorm";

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

    @Column({
        type: "varchar",
        length: 120,
        nullable: false,
        select: false
    })
    password_hash: string;

    @CreateDateColumn()
    created_at: Date;

    @UpdateDateColumn({
        type: "date",
        nullable: true
    })
    last_update: string;
}
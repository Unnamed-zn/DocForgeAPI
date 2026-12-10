import type { MigrationInterface, QueryRunner } from "typeorm";

export class CreateTableUsers1796348585514 implements MigrationInterface {
    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            create table users (
                id int primary key auto_increment,
                name varchar(120) not null,
                username varchar(120) unique not null,
                email varchar(120) unique not null,
                avatar varchar(120),
                bio varchar(250),
                gender varchar(60),
                password_hash varchar(120) not null,
                created_at datetime default current_timestamp,
                last_update datetime default current_timestamp on update current_timestamp
            )
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            drop table users
        `);
    }
}
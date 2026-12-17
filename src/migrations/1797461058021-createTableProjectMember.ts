import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateTableProjectMember1797461058021 implements MigrationInterface {
    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            create table project_member (
                id int primary key auto_increment,
                role enum('owner', 'admin', 'editor', 'viewer') default('viewer'),
                joined_at datetime default current_timestamp,
                project int not null,
                foreign key (project) references projects(id) on delete cascade,
                user int not null,
                foreign key (user) references users(id) on delete cascade
            )
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            drop table project_member
        `);
    }
}

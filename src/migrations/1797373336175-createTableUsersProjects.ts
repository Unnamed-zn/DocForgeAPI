import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateTableUsersProjects1797373336175 implements MigrationInterface {
    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            create table users_projects (
                id int primary key auto_increment,
                user_id int not null,
                project_id int not null,
                foreign key (user_id) references users(id) on delete cascade,
                foreign key (project_id) references projects(id) on delete cascade,
                created_at datetime default current_timestamp,
                last_update datetime default current_timestamp on update current_timestamp
            )
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            drop table users_projects
        `);
    }
}

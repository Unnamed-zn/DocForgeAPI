import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateTableProjectPatterns1797464102041 implements MigrationInterface {
    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            create table project_patterns (
                id int primary key auto_increment,
                project_id int not null,
                foreign key (project_id) references projects(id) on delete cascade,
                pattern_id int not null,
                foreign key (pattern_id) references patterns(id) on delete cascade,
                created_at datetime default current_timestamp,
                last_update datetime default current_timestamp on update current_timestamp
            )
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            drop table project_patterns
        `);
    }
}

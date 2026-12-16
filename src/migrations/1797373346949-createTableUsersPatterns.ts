import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateTableUsersPatterns1797373346949 implements MigrationInterface {
    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            create table users_patterns (
                id int primary key auto_increment,
                user_id int not null,
                pattern_id int not null,
                foreign key (user_id) references users(id) on delete cascade,
                foreign key (pattern_id) references patterns(id) on delete cascade,
                created_at datetime default current_timestamp,
                last_update datetime default current_timestamp on update current_timestamp
            )
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            drop table users_patterns
        `);
    }
}
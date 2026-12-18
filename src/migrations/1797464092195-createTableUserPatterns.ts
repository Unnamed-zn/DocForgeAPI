import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateTableUserPatterns1797464092195 implements MigrationInterface {
    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            create table user_patterns (
                id int primary key auto_increment,
                user_id int not null,
                foreign key (user_id) references users(id) on delete cascade,
                pattern_id int not null,
                foreign key (pattern) references patterns(id) on delete cascade,
                created_at datetime default current_timestamp,
                last_update datetime default current_timestamp on update current_timestamp
            )
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            drop table user_patterns
        `);
    }
}

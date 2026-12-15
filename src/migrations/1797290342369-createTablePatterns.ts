import type { MigrationInterface, QueryRunner } from "typeorm";

export class CreateTablePatterns1797290342369 implements MigrationInterface {
    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            create table patterns (
                id int primary key auto_increment,
                name varchar(120) not null,
                marker varchar(15) not null,
                justify enum('left', 'center', 'right') default 'left',
                font_family varchar(120) default 'Arial',
                font_size int default 12,
                font_bold boolean default false,
                font_italic boolean default false,
                space_after int default 10,
                space_before int default 10,
                color varchar(7) default '#000000',
                public boolean default false,
                author_id int not null,
                foreign key (author_id) references users(id) on delete cascade,
                created_at datetime default current_timestamp,
                last_update datetime default current_timestamp on update current_timestamp
            )
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            drop table patterns
        `);
    }
}

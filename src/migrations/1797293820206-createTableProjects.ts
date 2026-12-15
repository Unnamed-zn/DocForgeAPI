import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateTableProjects1797293820206 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            create table projects (
                id int primary key auto_increment,
                name varchar(120) not null,
                description varchar(250) default null,
                created_at datetime default current_timestamp,
                last_update datetime default current_timestamp on update current_timestamp,
                last_access datetime default current_timestamp,
                deleted_at enum(null, datetime) default null,
                default_output_format enum('pdf', 'docx', 'html') default 'pdf',
                author_id int not null,
                foreign key (author_id) references users(id) on delete cascade,
                page_size varchar(9) default '2480x3508',
                margins_varchar(15) default '354x236x354x236',
                language varchar(5) default 'en-US'
            )        
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            drop table projects
        `);
    }

}

import { MigrationInterface, QueryRunner } from "typeorm";

export class UpdateTableProjects1797545511453 implements MigrationInterface {
    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.dropColumn("projects", "page_size");
        await queryRunner.dropColumn("projects", "default_output_format");
        await queryRunner.dropColumn("projects", "margins");
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
    }
}

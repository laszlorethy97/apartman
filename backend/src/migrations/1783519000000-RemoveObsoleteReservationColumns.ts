import { MigrationInterface, QueryRunner } from "typeorm";

export class RemoveObsoleteReservationColumns1783519000000 implements MigrationInterface {
    name = 'RemoveObsoleteReservationColumns1783519000000'

    public async up(queryRunner: QueryRunner): Promise<void> {
        if (await queryRunner.hasColumn('reservation', 'status')) {
            await queryRunner.query(`ALTER TABLE \`reservation\` DROP COLUMN \`status\``);
        }

        if (await queryRunner.hasColumn('reservation', 'isSeason')) {
            await queryRunner.query(`ALTER TABLE \`reservation\` DROP COLUMN \`isSeason\``);
        }
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`reservation\` ADD \`isSeason\` tinyint NOT NULL DEFAULT 0`);
        await queryRunner.query(`ALTER TABLE \`reservation\` ADD \`status\` varchar(255) NOT NULL DEFAULT 'confirmed'`);
    }
}
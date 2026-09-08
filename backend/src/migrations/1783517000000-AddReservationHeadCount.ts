import { MigrationInterface, QueryRunner } from "typeorm";

export class AddReservationHeadCount1783517000000 implements MigrationInterface {
    name = 'AddReservationHeadCount1783517000000'

    public async up(queryRunner: QueryRunner): Promise<void> {
        const hasHeadCount = await queryRunner.hasColumn('reservation', 'headCount');

        if (!hasHeadCount) {
            await queryRunner.query(`
                ALTER TABLE \`reservation\`
                ADD \`headCount\` int NOT NULL DEFAULT 1
            `);
        }
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`reservation\` DROP COLUMN \`headCount\``);
    }
}
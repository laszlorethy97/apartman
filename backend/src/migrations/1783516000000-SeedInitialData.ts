import { MigrationInterface, QueryRunner } from "typeorm";

export class SeedInitialData1783516000000 implements MigrationInterface {
    name = 'SeedInitialData1783516000000'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            INSERT INTO \`role\` (\`id\`, \`type\`)
            VALUES (1, 'general'), (2, 'admin')
            ON DUPLICATE KEY UPDATE \`type\` = VALUES(\`type\`)
        `);

        await queryRunner.query(`
            INSERT INTO \`apartman\` (\`name\`, \`price\`, \`address\`, \`capacity\`)
            SELECT 'Árnyas apartman', 20000, '8220 Balatonalmádi Árnyas u.14.', 4
            WHERE NOT EXISTS (
                SELECT 1 FROM \`apartman\`
                WHERE \`name\` = 'Árnyas apartman'
            )
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DELETE FROM \`apartman\` WHERE \`name\` = 'Árnyas apartman'`);
        await queryRunner.query(`DELETE FROM \`role\` WHERE \`id\` IN (1, 2)`);
    }
}
import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateMaintenance1783518000000 implements MigrationInterface {
    name = 'CreateMaintenance1783518000000'

    public async up(queryRunner: QueryRunner): Promise<void> {
        if (!(await queryRunner.hasTable('maintenance'))) {
            await queryRunner.query(`
                CREATE TABLE \`maintenance\` (
                    \`id\` int NOT NULL AUTO_INCREMENT,
                    \`startDate\` datetime NOT NULL,
                    \`endDate\` datetime NOT NULL,
                    \`apartmanId\` int NULL,
                    PRIMARY KEY (\`id\`)
                ) ENGINE=InnoDB
            `);
        }

        const maintenanceTable = await queryRunner.getTable('maintenance');
        const hasApartmanForeignKey = maintenanceTable?.foreignKeys.some(
            foreignKey => foreignKey.name === 'FK_maintenance_apartman',
        );

        if (!hasApartmanForeignKey) {
            await queryRunner.query(`
                ALTER TABLE \`maintenance\`
                ADD CONSTRAINT \`FK_maintenance_apartman\`
                FOREIGN KEY (\`apartmanId\`) REFERENCES \`apartman\`(\`id\`)
                ON DELETE NO ACTION ON UPDATE NO ACTION
            `);
        }
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`maintenance\` DROP FOREIGN KEY \`FK_maintenance_apartman\``);
        await queryRunner.query(`DROP TABLE \`maintenance\``);
    }
}
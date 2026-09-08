import { MigrationInterface, QueryRunner } from "typeorm";

export class RenameInvoiceIssueDate1783520000000 implements MigrationInterface {
    name = 'RenameInvoiceIssueDate1783520000000'

    public async up(queryRunner: QueryRunner): Promise<void> {
        if (await queryRunner.hasColumn('invoice', 'issuDate')) {
            await queryRunner.query(`ALTER TABLE \`invoice\` CHANGE \`issuDate\` \`issueDate\` datetime NOT NULL`);
        }
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`invoice\` CHANGE \`issueDate\` \`issuDate\` datetime NOT NULL`);
    }
}
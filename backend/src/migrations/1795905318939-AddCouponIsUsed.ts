import { MigrationInterface, QueryRunner } from "typeorm";

export class AddCouponIsUsed1795905318939 implements MigrationInterface {
    name = 'AddCouponIsUsed1795905318939'

    public async up(queryRunner: QueryRunner): Promise<void> {
        if (!(await queryRunner.hasColumn('coupon', 'isUsed'))) {
            await queryRunner.query(
                'ALTER TABLE `coupon` ADD `isUsed` tinyint NOT NULL DEFAULT 0',
            );
        }
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        if (await queryRunner.hasColumn('coupon', 'isUsed')) {
            await queryRunner.dropColumn('coupon', 'isUsed');
        }
    }

}

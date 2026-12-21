import type { QueryInterface } from 'sequelize';

export default {
  name: '032-driver-weekly-payment-cancellation',

  async up(queryInterface: QueryInterface): Promise<void> {
    // 1. Remove the foreign key that depends on the old unique index.
    await queryInterface.sequelize.query(`
      ALTER TABLE driver_weekly_payment_items
      DROP FOREIGN KEY driver_weekly_payment_items_ibfk_2
    `);

    // 2. Remove the old globally unique order_id index.
    await queryInterface.sequelize.query(`
      ALTER TABLE driver_weekly_payment_items
      DROP INDEX uniq_order_in_weekly_payment
    `);

    // 3. Add a non-unique index for the orders foreign key.
    await queryInterface.sequelize.query(`
      ALTER TABLE driver_weekly_payment_items
      ADD INDEX idx_driver_weekly_payment_items_order_id (order_id)
    `);

    // 4. Add a unique composite index.
    // An order can now appear in different weekly payments,
    // but cannot appear twice in the same weekly payment.
    await queryInterface.sequelize.query(`
      ALTER TABLE driver_weekly_payment_items
      ADD UNIQUE INDEX uq_weekly_payment_order (
        driver_weekly_payment_id,
        order_id
      )
    `);

    // 5. Restore the foreign key with its original behavior.
    await queryInterface.sequelize.query(`
      ALTER TABLE driver_weekly_payment_items
      ADD CONSTRAINT driver_weekly_payment_items_ibfk_2
      FOREIGN KEY (order_id)
      REFERENCES orders (id)
      ON DELETE RESTRICT
      ON UPDATE CASCADE
    `);
  },

  async down(queryInterface: QueryInterface): Promise<void> {
    // 1. Remove the order foreign key.
    await queryInterface.sequelize.query(`
      ALTER TABLE driver_weekly_payment_items
      DROP FOREIGN KEY driver_weekly_payment_items_ibfk_2
    `);

    // 2. Remove the composite unique index.
    await queryInterface.sequelize.query(`
      ALTER TABLE driver_weekly_payment_items
      DROP INDEX uq_weekly_payment_order
    `);

    // 3. Remove the non-unique order_id index.
    await queryInterface.sequelize.query(`
      ALTER TABLE driver_weekly_payment_items
      DROP INDEX idx_driver_weekly_payment_items_order_id
    `);

    // 4. Restore the original globally unique order_id index.
    await queryInterface.sequelize.query(`
      ALTER TABLE driver_weekly_payment_items
      ADD UNIQUE INDEX uniq_order_in_weekly_payment (order_id)
    `);

    // 5. Restore the original foreign key.
    await queryInterface.sequelize.query(`
      ALTER TABLE driver_weekly_payment_items
      ADD CONSTRAINT driver_weekly_payment_items_ibfk_2
      FOREIGN KEY (order_id)
      REFERENCES orders (id)
      ON DELETE RESTRICT
      ON UPDATE CASCADE
    `);
  },
};
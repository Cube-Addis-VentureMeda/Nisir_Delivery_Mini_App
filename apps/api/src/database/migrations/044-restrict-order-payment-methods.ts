
import { QueryInterface } from 'sequelize';

/**
 * The customer checkout contract supports COD and bank transfer only.
 * Historical `online` orders must be reconciled explicitly before this schema
 * change; silently relabelling them as COD or bank transfer would corrupt
 * payment history.
 */
export default {
  name: '044-restrict-order-payment-methods',

  async up(queryInterface: QueryInterface): Promise<void> {
    const [rows] = await queryInterface.sequelize.query(
      "SELECT COUNT(*) AS count FROM orders WHERE payment_method = 'online'",
    );
    const count = Number((rows as Array<{ count: number | string }>)[0]?.count ?? 0);

    if (count > 0) {
      throw new Error(
        `Migration 044 stopped: ${count} historical order(s) still use payment_method='online'. Reconcile those orders and payments explicitly before retrying; no records were changed.`,
      );
    }

    await queryInterface.sequelize.query(
      "ALTER TABLE orders MODIFY payment_method ENUM('cod', 'bank_transfer') NOT NULL",
    );
  },

  async down(queryInterface: QueryInterface): Promise<void> {
    await queryInterface.sequelize.query(
      "ALTER TABLE orders MODIFY payment_method ENUM('cod', 'online', 'bank_transfer') NOT NULL",
    );
  },
};

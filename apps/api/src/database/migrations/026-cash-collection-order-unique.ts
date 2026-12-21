// src/database/migrations/026-cash-collection-order-unique.ts
import { QueryInterface } from 'sequelize';

export default {
  name: '026-cash-collection-order-unique',
  async up(queryInterface: QueryInterface) {
    // Enforce 1:1 order-to-cash-collection invariant at database level
    await queryInterface.addIndex('cash_collections', ['order_id'], {
      unique: true,
      name: 'uq_cash_collections_order_id',
    });
  },
  async down(queryInterface: QueryInterface) {
    await queryInterface.removeIndex('cash_collections', 'uq_cash_collections_order_id');
  },
};

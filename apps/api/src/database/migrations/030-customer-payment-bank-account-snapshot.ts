import type { QueryInterface } from 'sequelize';

/**
 * Compatibility marker.
 *
 * Migration 029 already creates the company-bank-account relationship and all
 * immutable bank-account snapshot columns on customer_payments. This migration
 * was introduced later with the same DDL, which made fresh installs fail with
 * duplicate-column / duplicate-constraint errors. Keep the migration registered
 * so databases that have already recorded its name retain a consistent history.
 */
export default {
  name: '030-customer-payment-bank-account-snapshot',

  async up(_queryInterface: QueryInterface) {
    // Intentionally empty: the schema is created by migration 029.
  },

  async down(_queryInterface: QueryInterface) {
    // Intentionally empty: migration 029 owns these schema objects.
  },
};

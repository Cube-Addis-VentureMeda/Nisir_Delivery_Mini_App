import { DataTypes, QueryInterface } from 'sequelize';
export default {
  name: '039-merchant-fee-consent-snapshots',
  async up(queryInterface: QueryInterface): Promise<void> {
    await queryInterface.addColumn('merchant_orders', 'customer_pays_service_fee', { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false });
    await queryInterface.addColumn('merchant_orders', 'customer_accepted_service_fee', { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false });
  },
  async down(queryInterface: QueryInterface): Promise<void> {
    await queryInterface.removeColumn('merchant_orders', 'customer_accepted_service_fee');
    await queryInterface.removeColumn('merchant_orders', 'customer_pays_service_fee');
  },
};

import { DataTypes, QueryInterface } from 'sequelize';
export default {
  name: '043-order-delivery-base-rate-snapshots',
  async up(queryInterface: QueryInterface): Promise<void> {
    await queryInterface.addColumn('orders', 'single_restaurant_base_fee_rate', { type: DataTypes.DECIMAL(12, 2), allowNull: false, defaultValue: 50.00 });
    await queryInterface.addColumn('orders', 'additional_restaurant_fee_rate', { type: DataTypes.DECIMAL(12, 2), allowNull: false, defaultValue: 20.00 });
  },
  async down(queryInterface: QueryInterface): Promise<void> {
    await queryInterface.removeColumn('orders', 'additional_restaurant_fee_rate');
    await queryInterface.removeColumn('orders', 'single_restaurant_base_fee_rate');
  },
};

import { DataTypes, QueryInterface } from 'sequelize';
export default {
  name: '040-order-pricing-rate-snapshots',
  async up(queryInterface: QueryInterface): Promise<void> {
    await queryInterface.addColumn('orders', 'company_food_fee_per_unit', { type: DataTypes.DECIMAL(12, 2), allowNull: false, defaultValue: 20 });
    await queryInterface.addColumn('orders', 'restaurant_service_rate', { type: DataTypes.DECIMAL(5, 4), allowNull: false, defaultValue: 0.05 });
    await queryInterface.addColumn('orders', 'delivery_per_km_rate', { type: DataTypes.DECIMAL(12, 2), allowNull: false, defaultValue: 0 });
  },
  async down(queryInterface: QueryInterface): Promise<void> {
    await queryInterface.removeColumn('orders', 'delivery_per_km_rate');
    await queryInterface.removeColumn('orders', 'restaurant_service_rate');
    await queryInterface.removeColumn('orders', 'company_food_fee_per_unit');
  },
};

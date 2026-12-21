import { DataTypes, QueryInterface } from 'sequelize';
export default {
  name: '041-additional-restaurant-delivery-fee',
  async up(queryInterface: QueryInterface): Promise<void> {
    await queryInterface.addColumn('platform_pricing_rules', 'additional_restaurant_fee', {
      type: DataTypes.DECIMAL(12, 2), allowNull: false, defaultValue: 20.00,
    });
  },
  async down(queryInterface: QueryInterface): Promise<void> {
    await queryInterface.removeColumn('platform_pricing_rules', 'additional_restaurant_fee');
  },
};

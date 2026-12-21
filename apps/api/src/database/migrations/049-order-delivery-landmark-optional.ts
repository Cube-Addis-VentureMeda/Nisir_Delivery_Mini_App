import { DataTypes, QueryInterface } from 'sequelize';

export default {
  name: '049-order-delivery-landmark-optional',
  async up(queryInterface: QueryInterface) {
    await queryInterface.changeColumn('orders', 'delivery_landmark', {
      type: DataTypes.STRING(255),
      allowNull: true,
    });
  },
  async down(queryInterface: QueryInterface) {
    // Restore the previous NOT NULL constraint without losing orders created
    // while landmarks were optional. Empty string represents no legacy value.
    await queryInterface.bulkUpdate(
      'orders',
      { delivery_landmark: '' },
      { delivery_landmark: null },
    );
    await queryInterface.changeColumn('orders', 'delivery_landmark', {
      type: DataTypes.STRING(255),
      allowNull: false,
    });
  },
};

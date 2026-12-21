import { DataTypes, QueryInterface } from 'sequelize';

export default {
  name: '038-order-custody-timestamps',
  async up(queryInterface: QueryInterface): Promise<void> {
    await queryInterface.addColumn('orders', 'picked_up_at', { type: DataTypes.DATE, allowNull: true });
    await queryInterface.addColumn('customer_payments', 'rejected_by_staff_id', {
      type: DataTypes.BIGINT.UNSIGNED, allowNull: true,
      references: { model: 'staff_users', key: 'id' }, onUpdate: 'CASCADE', onDelete: 'SET NULL',
    });
  },
  async down(queryInterface: QueryInterface): Promise<void> {
    await queryInterface.removeColumn('customer_payments', 'rejected_by_staff_id');
    await queryInterface.removeColumn('orders', 'picked_up_at');
  },
};

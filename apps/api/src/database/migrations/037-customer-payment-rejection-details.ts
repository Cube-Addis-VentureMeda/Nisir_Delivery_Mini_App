import { DataTypes, type QueryInterface } from 'sequelize';

export default {
  name: '037-customer-payment-rejection-details',

  async up(queryInterface: QueryInterface): Promise<void> {
    await queryInterface.addColumn('customer_payments', 'rejection_reason', {
      type: DataTypes.STRING(500),
      allowNull: true,
    });

    await queryInterface.addColumn('customer_payments', 'rejected_at', {
      type: DataTypes.DATE,
      allowNull: true,
    });
  },

  async down(queryInterface: QueryInterface): Promise<void> {
    await queryInterface.removeColumn('customer_payments', 'rejection_reason');
    await queryInterface.removeColumn('customer_payments', 'rejected_at');
  },
};
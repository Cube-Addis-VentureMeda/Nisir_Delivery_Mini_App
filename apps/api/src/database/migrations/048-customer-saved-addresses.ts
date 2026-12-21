import { DataTypes, QueryInterface } from 'sequelize';

export default {
  name: '048-customer-saved-addresses',
  async up(queryInterface: QueryInterface) {
    await queryInterface.createTable('customer_saved_addresses', {
      id: { type: DataTypes.BIGINT.UNSIGNED, autoIncrement: true, primaryKey: true, allowNull: false },
      customer_id: {
        type: DataTypes.BIGINT.UNSIGNED,
        allowNull: false,
        references: { model: 'customers', key: 'id' },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      label: { type: DataTypes.STRING(40), allowNull: false },
      address: { type: DataTypes.STRING(500), allowNull: false },
      landmark: { type: DataTypes.STRING(255), allowNull: true },
      latitude: { type: DataTypes.DECIMAL(10, 7), allowNull: false },
      longitude: { type: DataTypes.DECIMAL(10, 7), allowNull: false },
      instructions: { type: DataTypes.TEXT, allowNull: true },
      is_default: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
      created_at: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
      updated_at: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
    });
    await queryInterface.addIndex('customer_saved_addresses', ['customer_id'], {
      name: 'idx_customer_saved_addresses_customer_id',
    });
    await queryInterface.addIndex('customer_saved_addresses', ['customer_id', 'is_default'], {
      name: 'idx_customer_saved_addresses_default',
    });
  },
  async down(queryInterface: QueryInterface) {
    await queryInterface.dropTable('customer_saved_addresses');
  },
};

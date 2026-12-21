import { DataTypes, QueryInterface } from 'sequelize';
export default {
  name: '042-order-driver-assignment-history',
  async up(queryInterface: QueryInterface): Promise<void> {
    await queryInterface.createTable('order_driver_assignments', {
      id: { type: DataTypes.BIGINT.UNSIGNED, autoIncrement: true, primaryKey: true },
      order_id: { type: DataTypes.BIGINT.UNSIGNED, allowNull: false, references: { model: 'orders', key: 'id' }, onUpdate: 'CASCADE', onDelete: 'CASCADE' },
      previous_driver_id: { type: DataTypes.BIGINT.UNSIGNED, allowNull: true, references: { model: 'drivers', key: 'id' }, onUpdate: 'CASCADE', onDelete: 'SET NULL' },
      new_driver_id: { type: DataTypes.BIGINT.UNSIGNED, allowNull: true, references: { model: 'drivers', key: 'id' }, onUpdate: 'CASCADE', onDelete: 'SET NULL' },
      action: { type: DataTypes.ENUM('claimed', 'assigned', 'reassigned', 'unassigned', 'custody_exception'), allowNull: false },
      actor_type: { type: DataTypes.ENUM('driver', 'staff'), allowNull: false },
      actor_id: { type: DataTypes.BIGINT.UNSIGNED, allowNull: false },
      reason: { type: DataTypes.STRING(500), allowNull: true },
      picked_up_at: { type: DataTypes.DATE, allowNull: true },
      created_at: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
      updated_at: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
    });
    await queryInterface.addIndex('order_driver_assignments', ['order_id', 'created_at'], { name: 'idx_order_driver_assignments_history' });
  },
  async down(queryInterface: QueryInterface): Promise<void> { await queryInterface.dropTable('order_driver_assignments'); },
};

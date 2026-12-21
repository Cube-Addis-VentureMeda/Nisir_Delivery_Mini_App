import { DataTypes, QueryInterface } from 'sequelize';

export default {
  name: '047-maintenance-mode',
  async up(queryInterface: QueryInterface) {
    await queryInterface.createTable('system_settings', {
      id: { type: DataTypes.INTEGER.UNSIGNED, primaryKey: true, allowNull: false },
      maintenance_enabled: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
      updated_by_staff_id: { type: DataTypes.BIGINT.UNSIGNED, allowNull: true },
      created_at: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
      updated_at: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
    });
    await queryInterface.addConstraint('system_settings', {
      fields: ['updated_by_staff_id'],
      type: 'foreign key',
      name: 'fk_system_settings_updated_by_staff',
      references: { table: 'staff_users', field: 'id' },
      onDelete: 'SET NULL',
      onUpdate: 'CASCADE',
    });
    await queryInterface.bulkInsert('system_settings', [{ id: 1, maintenance_enabled: false, updated_by_staff_id: null, created_at: new Date(), updated_at: new Date() }]);
  },
  async down(queryInterface: QueryInterface) {
    await queryInterface.dropTable('system_settings');
  },
};

import type { QueryInterface } from 'sequelize';

export default {
  name: '045-staff-role-enum-admin-operations',
  async up(queryInterface: QueryInterface): Promise<void> {
    // Temporarily widen the enum, normalize legacy values, then restrict it.
    await queryInterface.sequelize.query("ALTER TABLE staff_users MODIFY role ENUM('admin','operations','finance') NOT NULL");
    await queryInterface.sequelize.query("UPDATE staff_users SET role = 'operations' WHERE role = 'finance' OR role NOT IN ('admin','operations')");
    await queryInterface.sequelize.query("ALTER TABLE staff_users MODIFY role ENUM('admin','operations') NOT NULL");
  },
  async down(queryInterface: QueryInterface): Promise<void> {
    // Keep the supported two-role schema on rollback; never restore finance.
    await queryInterface.sequelize.query("ALTER TABLE staff_users MODIFY role ENUM('admin','operations') NOT NULL");
  },
};

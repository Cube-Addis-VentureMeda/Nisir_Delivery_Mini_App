import type { QueryInterface } from 'sequelize';

export default {
  name: '031-staff-operations-role',

  async up(queryInterface: QueryInterface): Promise<void> {
    // Allow the old and new roles temporarily.
    await queryInterface.sequelize.query(`
      ALTER TABLE staff_users
      MODIFY role ENUM('admin', 'finance', 'operations') NOT NULL
    `);

    // Convert existing finance staff to operations.
    await queryInterface.sequelize.query(`
      UPDATE staff_users
      SET role = 'operations'
      WHERE role = 'finance'
    `);

    // Remove the obsolete finance role.
    await queryInterface.sequelize.query(`
      ALTER TABLE staff_users
      MODIFY role ENUM('admin', 'operations') NOT NULL
    `);
  },

  async down(queryInterface: QueryInterface): Promise<void> {
    // Restore the old role temporarily.
    await queryInterface.sequelize.query(`
      ALTER TABLE staff_users
      MODIFY role ENUM('admin', 'operations', 'finance') NOT NULL
    `);

    // Reverse the role conversion.
    await queryInterface.sequelize.query(`
      UPDATE staff_users
      SET role = 'finance'
      WHERE role = 'operations'
    `);

    // Restore the original enum.
    await queryInterface.sequelize.query(`
      ALTER TABLE staff_users
      MODIFY role ENUM('admin', 'finance') NOT NULL
    `);
  },
};
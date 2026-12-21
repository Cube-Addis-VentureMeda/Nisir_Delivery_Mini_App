import { DataTypes, QueryInterface } from 'sequelize';

export default {
  name: '046-staff-telegram-outbox-delivery',
  async up(queryInterface: QueryInterface): Promise<void> {
    await queryInterface.addColumn('notification_outbox', 'staff_tg_status', { type: DataTypes.ENUM('pending','processing','sent','failed','skipped'), allowNull: false, defaultValue: 'skipped' });
    await queryInterface.addColumn('notification_outbox', 'staff_tg_attempts', { type: DataTypes.INTEGER.UNSIGNED, allowNull: false, defaultValue: 0 });
    await queryInterface.addColumn('notification_outbox', 'staff_tg_next_retry_at', { type: DataTypes.DATE, allowNull: true });
    await queryInterface.addColumn('notification_outbox', 'staff_tg_locked_at', { type: DataTypes.DATE, allowNull: true });
    await queryInterface.addColumn('notification_outbox', 'staff_tg_lock_token', { type: DataTypes.STRING(36), allowNull: true });
    await queryInterface.addColumn('notification_outbox', 'staff_tg_last_error', { type: DataTypes.STRING(500), allowNull: true });
    await queryInterface.addIndex('notification_outbox', ['staff_tg_status','staff_tg_next_retry_at'], { name: 'idx_outbox_staff_tg_retry' });
  },
  async down(queryInterface: QueryInterface): Promise<void> {
    await queryInterface.removeIndex('notification_outbox', 'idx_outbox_staff_tg_retry');
    for (const column of ['staff_tg_last_error','staff_tg_lock_token','staff_tg_locked_at','staff_tg_next_retry_at','staff_tg_attempts','staff_tg_status']) await queryInterface.removeColumn('notification_outbox', column);
  },
};

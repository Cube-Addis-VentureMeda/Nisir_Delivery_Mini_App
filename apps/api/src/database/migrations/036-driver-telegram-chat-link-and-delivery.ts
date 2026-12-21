import { DataTypes, QueryInterface } from 'sequelize';

export default {
  name: '036-driver-telegram-chat-link-and-delivery',

  async up(queryInterface: QueryInterface): Promise<void> {
    await queryInterface.addColumn('drivers', 'telegram_chat_link_token_hash', {
      type: DataTypes.STRING(64),
      allowNull: true,
    });
    await queryInterface.addColumn('drivers', 'telegram_chat_link_token_expires_at', {
      type: DataTypes.DATE,
      allowNull: true,
    });
    await queryInterface.addIndex('drivers', ['telegram_chat_link_token_hash'], {
      name: 'idx_drivers_tg_chat_link_token_hash',
    });

    // Existing outbox rows must not be replayed to drivers during migration.
    // New rows explicitly start as pending in recordOrderStatusOutbox().
    await queryInterface.addColumn('notification_outbox', 'driver_tg_status', {
      type: DataTypes.ENUM('pending', 'processing', 'sent', 'failed', 'skipped'),
      allowNull: false,
      defaultValue: 'skipped',
    });
    await queryInterface.addColumn('notification_outbox', 'driver_tg_attempts', {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
      defaultValue: 0,
    });
    await queryInterface.addColumn('notification_outbox', 'driver_tg_next_retry_at', {
      type: DataTypes.DATE,
      allowNull: true,
    });
    await queryInterface.addColumn('notification_outbox', 'driver_tg_locked_at', {
      type: DataTypes.DATE,
      allowNull: true,
    });
    await queryInterface.addColumn('notification_outbox', 'driver_tg_lock_token', {
      type: DataTypes.STRING(36),
      allowNull: true,
    });
    await queryInterface.addColumn('notification_outbox', 'driver_tg_last_error', {
      type: DataTypes.STRING(500),
      allowNull: true,
    });
    await queryInterface.addIndex(
      'notification_outbox',
      ['driver_tg_status', 'driver_tg_next_retry_at'],
      { name: 'idx_outbox_driver_tg_retry' },
    );
  },

  async down(queryInterface: QueryInterface): Promise<void> {
    await queryInterface.removeIndex('notification_outbox', 'idx_outbox_driver_tg_retry');
    await queryInterface.removeColumn('notification_outbox', 'driver_tg_last_error');
    await queryInterface.removeColumn('notification_outbox', 'driver_tg_lock_token');
    await queryInterface.removeColumn('notification_outbox', 'driver_tg_locked_at');
    await queryInterface.removeColumn('notification_outbox', 'driver_tg_next_retry_at');
    await queryInterface.removeColumn('notification_outbox', 'driver_tg_attempts');
    await queryInterface.removeColumn('notification_outbox', 'driver_tg_status');
    await queryInterface.removeIndex('drivers', 'idx_drivers_tg_chat_link_token_hash');
    await queryInterface.removeColumn('drivers', 'telegram_chat_link_token_expires_at');
    await queryInterface.removeColumn('drivers', 'telegram_chat_link_token_hash');
  },
};

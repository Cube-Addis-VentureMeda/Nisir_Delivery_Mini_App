
import { DataTypes, QueryInterface } from 'sequelize';

export default {
  name: '035-outbox-websocket-delivery-lock',

  async up(queryInterface: QueryInterface): Promise<void> {
    await queryInterface.changeColumn(
      'notification_outbox',
      'ws_status',
      {
        type: DataTypes.ENUM(
          'pending',
          'processing',
          'sent',
          'failed',
        ),
        allowNull: false,
        defaultValue: 'pending',
      },
    );

    await queryInterface.addColumn(
      'notification_outbox',
      'ws_next_retry_at',
      {
        type: DataTypes.DATE,
        allowNull: true,
      },
    );

    await queryInterface.addColumn(
      'notification_outbox',
      'ws_locked_at',
      {
        type: DataTypes.DATE,
        allowNull: true,
      },
    );

    await queryInterface.addColumn(
      'notification_outbox',
      'ws_lock_token',
      {
        type: DataTypes.STRING(36),
        allowNull: true,
      },
    );

    await queryInterface.addColumn(
      'notification_outbox',
      'ws_last_error',
      {
        type: DataTypes.STRING(500),
        allowNull: true,
      },
    );

    await queryInterface.addIndex(
      'notification_outbox',
      ['ws_status', 'ws_next_retry_at'],
      {
        name: 'idx_outbox_ws_delivery_retry',
      },
    );

    await queryInterface.addIndex(
      'notification_outbox',
      ['ws_locked_at'],
      {
        name: 'idx_outbox_ws_locked_at',
      },
    );
  },

  async down(queryInterface: QueryInterface): Promise<void> {
    await queryInterface.removeIndex(
      'notification_outbox',
      'idx_outbox_ws_delivery_retry',
    );

    await queryInterface.removeIndex(
      'notification_outbox',
      'idx_outbox_ws_locked_at',
    );

    await queryInterface.removeColumn(
      'notification_outbox',
      'ws_last_error',
    );

    await queryInterface.removeColumn(
      'notification_outbox',
      'ws_lock_token',
    );

    await queryInterface.removeColumn(
      'notification_outbox',
      'ws_locked_at',
    );

    await queryInterface.removeColumn(
      'notification_outbox',
      'ws_next_retry_at',
    );

    await queryInterface.changeColumn(
      'notification_outbox',
      'ws_status',
      {
        type: DataTypes.ENUM('pending', 'sent', 'failed'),
        allowNull: false,
        defaultValue: 'pending',
      },
    );
  },
};

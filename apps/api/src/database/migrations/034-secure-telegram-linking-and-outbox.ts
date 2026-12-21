// src/database/migrations/034-secure-telegram-linking-and-outbox.ts
import { DataTypes, QueryInterface } from 'sequelize';

export default {
  name: '034-secure-telegram-linking-and-outbox',

  async up(queryInterface: QueryInterface) {
    // 1. Add single-use expiring Telegram linking token fields to customers
    await queryInterface.addColumn('customers', 'telegram_link_token_hash', {
      type: DataTypes.STRING(64),
      allowNull: true,
    });

    await queryInterface.addColumn('customers', 'telegram_link_token_expires_at', {
      type: DataTypes.DATE,
      allowNull: true,
    });

    // Enforce unique telegram_chat_id across customers (NULLs remain distinct in MySQL)
    await queryInterface.addIndex('customers', ['telegram_chat_id'], {
      name: 'uniq_customers_telegram_chat_id',
      unique: true,
    });

    // Index for fast token hash lookup during bot /start linking
    await queryInterface.addIndex('customers', ['telegram_link_token_hash'], {
      name: 'idx_customers_tg_link_token_hash',
    });

    // 2. Create durable notification outbox table
    await queryInterface.createTable('notification_outbox', {
      id: {
        type: DataTypes.BIGINT.UNSIGNED,
        autoIncrement: true,
        primaryKey: true,
      },
      event_key: {
        type: DataTypes.STRING(160),
        allowNull: false,
        unique: true,
      },
      order_id: {
        type: DataTypes.BIGINT.UNSIGNED,
        allowNull: false,
      },
      customer_id: {
        type: DataTypes.BIGINT.UNSIGNED,
        allowNull: false,
      },
      order_number: {
        type: DataTypes.STRING(64),
        allowNull: false,
      },
      previous_status: {
        type: DataTypes.STRING(40),
        allowNull: false,
      },
      new_status: {
        type: DataTypes.STRING(40),
        allowNull: false,
      },
      payload_json: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      ws_status: {
        type: DataTypes.ENUM('pending', 'sent', 'failed'),
        allowNull: false,
        defaultValue: 'pending',
      },
      tg_status: {
        type: DataTypes.ENUM('pending', 'processing', 'sent', 'failed', 'skipped'),
        allowNull: false,
        defaultValue: 'pending',
      },
      ws_attempts: {
        type: DataTypes.INTEGER.UNSIGNED,
        allowNull: false,
        defaultValue: 0,
      },
      tg_attempts: {
        type: DataTypes.INTEGER.UNSIGNED,
        allowNull: false,
        defaultValue: 0,
      },
      next_retry_at: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      locked_at: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      last_error: {
        type: DataTypes.STRING(500),
        allowNull: true,
      },
      created_at: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
      },
      updated_at: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
      },
    });

    await queryInterface.addIndex('notification_outbox', ['tg_status', 'next_retry_at'], {
      name: 'idx_outbox_tg_status_retry',
    });
    await queryInterface.addIndex('notification_outbox', ['ws_status', 'next_retry_at'], {
      name: 'idx_outbox_ws_status_retry',
    });
    await queryInterface.addIndex('notification_outbox', ['locked_at'], {
      name: 'idx_outbox_locked_at',
    });
    await queryInterface.addIndex('notification_outbox', ['order_id'], {
      name: 'idx_outbox_order_id',
    });
  },

  async down(queryInterface: QueryInterface) {
    await queryInterface.dropTable('notification_outbox');
    await queryInterface.removeIndex('customers', 'idx_customers_tg_link_token_hash');
    await queryInterface.removeIndex('customers', 'uniq_customers_telegram_chat_id');
    await queryInterface.removeColumn('customers', 'telegram_link_token_expires_at');
    await queryInterface.removeColumn('customers', 'telegram_link_token_hash');
  },
};

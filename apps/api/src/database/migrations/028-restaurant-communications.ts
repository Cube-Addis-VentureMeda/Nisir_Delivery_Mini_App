// src/database/migrations/028-restaurant-communications.ts
import { DataTypes, QueryInterface } from 'sequelize';

export default {
  name: '028-restaurant-communications',
  async up(queryInterface: QueryInterface) {
    // 1. Add communication_status column to merchant_orders
    await queryInterface.addColumn('merchant_orders', 'communication_status', {
      type: DataTypes.ENUM(
        'awaiting_contact',
        'call_attempted',
        'contacted',
        'order_communicated',
        'accepted',
        'ready_reported',
        'issue_reported',
      ),
      allowNull: false,
      defaultValue: 'awaiting_contact',
    });

    await queryInterface.addIndex('merchant_orders', ['communication_status'], {
      name: 'idx_merchant_orders_comm_status',
    });

    // 2. Create merchant_order_communications table (append-only history)
    await queryInterface.createTable('merchant_order_communications', {
      id: {
        type: DataTypes.BIGINT.UNSIGNED,
        autoIncrement: true,
        primaryKey: true,
      },
      merchant_order_id: {
        type: DataTypes.BIGINT.UNSIGNED,
        allowNull: false,
        references: { model: 'merchant_orders', key: 'id' },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      staff_id: {
        type: DataTypes.BIGINT.UNSIGNED,
        allowNull: false,
        references: { model: 'staff_users', key: 'id' },
        onUpdate: 'CASCADE',
        onDelete: 'RESTRICT',
      },
      event_type: {
        type: DataTypes.STRING(50),
        allowNull: false,
      },
      outcome: {
        type: DataTypes.STRING(50),
        allowNull: false,
      },
      notes: {
        type: DataTypes.TEXT,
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

    await queryInterface.addIndex('merchant_order_communications', ['merchant_order_id'], {
      name: 'idx_comm_merchant_order_id',
    });
    await queryInterface.addIndex('merchant_order_communications', ['staff_id'], {
      name: 'idx_comm_staff_id',
    });
  },

  async down(queryInterface: QueryInterface) {
    await queryInterface.dropTable('merchant_order_communications');
    await queryInterface.removeIndex('merchant_orders', 'idx_merchant_orders_comm_status');
    await queryInterface.removeColumn('merchant_orders', 'communication_status');
  },
};

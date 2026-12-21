// src/database/migrations/033-customer-telegram-notifications.ts
import { DataTypes, QueryInterface } from 'sequelize';

export default {
  name: '033-customer-telegram-notifications',

  async up(queryInterface: QueryInterface) {
    await queryInterface.addColumn('customers', 'telegram_chat_id', {
      type: DataTypes.STRING(100),
      allowNull: true,
    });

    await queryInterface.addColumn('customers', 'notifications_enabled', {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    });
  },

  async down(queryInterface: QueryInterface) {
    await queryInterface.removeColumn('customers', 'notifications_enabled');
    await queryInterface.removeColumn('customers', 'telegram_chat_id');
  },
};

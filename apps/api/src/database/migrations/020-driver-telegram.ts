
// src/database/migrations/020-driver-telegram.ts

import { DataTypes, QueryInterface } from 'sequelize';

export default {
  name: '020-driver-telegram',

  async up(queryInterface: QueryInterface) {
    await queryInterface.addColumn('drivers', 'telegram_user_id', {
      type: DataTypes.STRING(100),
      allowNull: true,
      unique: true,
    });

    await queryInterface.addColumn('drivers', 'telegram_chat_id', {
      type: DataTypes.STRING(100),
      allowNull: true,
    });
  },

  async down(queryInterface: QueryInterface) {
    await queryInterface.removeColumn(
      'drivers',
      'telegram_chat_id',
    );

    await queryInterface.removeColumn(
      'drivers',
      'telegram_user_id',
    );
  },
};


import { DataTypes, QueryInterface } from 'sequelize';

export default {
  name: '025-driver-telegram-link',

  async up(queryInterface: QueryInterface) {
    // Store the SHA-256 hash of the one-time Telegram linking code.
    await queryInterface.addColumn('drivers', 'telegram_link_token_hash', {
      type: DataTypes.STRING(64),
      allowNull: true,
    });

    // Store when the Telegram linking code expires.
    await queryInterface.addColumn(
      'drivers',
      'telegram_link_token_expires_at',
      {
        type: DataTypes.DATE,
        allowNull: true,
      },
    );
  },

  async down(queryInterface: QueryInterface) {
    // Remove the expiration column first.
    await queryInterface.removeColumn(
      'drivers',
      'telegram_link_token_expires_at',
    );

    // Remove the token hash column.
    await queryInterface.removeColumn(
      'drivers',
      'telegram_link_token_hash',
    );
  },
};

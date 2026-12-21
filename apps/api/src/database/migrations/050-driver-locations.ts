import { DataTypes, QueryInterface } from 'sequelize';

export default {
  name: '050-driver-locations',

  async up(queryInterface: QueryInterface) {
    await queryInterface.createTable('driver_locations', {
      driver_id: {
        type: DataTypes.BIGINT.UNSIGNED,
        allowNull: false,
        primaryKey: true,
        references: {
          model: 'drivers',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },

      latitude: {
        type: DataTypes.DECIMAL(10, 7),
        allowNull: false,
      },

      longitude: {
        type: DataTypes.DECIMAL(10, 7),
        allowNull: false,
      },

      accuracy: {
        type: DataTypes.DECIMAL(8, 2),
        allowNull: true,
      },

      device_timestamp: {
        type: DataTypes.DATE,
        allowNull: false,
      },

      received_at: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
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
  },

  async down(queryInterface: QueryInterface) {
    await queryInterface.dropTable('driver_locations');
  },
};
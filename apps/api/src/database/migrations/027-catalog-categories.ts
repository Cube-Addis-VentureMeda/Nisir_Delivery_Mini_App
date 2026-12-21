// src/database/migrations/027-catalog-categories.ts
import { DataTypes, QueryInterface } from 'sequelize';

export default {
  name: '027-catalog-categories',
  async up(queryInterface: QueryInterface) {
    // 1. Create catalog_categories table
    await queryInterface.createTable('catalog_categories', {
      id: {
        type: DataTypes.BIGINT.UNSIGNED,
        autoIncrement: true,
        primaryKey: true,
      },
      name: {
        type: DataTypes.STRING(100),
        allowNull: false,
      },
      slug: {
        type: DataTypes.STRING(120),
        allowNull: false,
      },
      merchant_type: {
        type: DataTypes.ENUM('restaurant', 'store'),
        allowNull: false,
      },
      parent_id: {
        type: DataTypes.BIGINT.UNSIGNED,
        allowNull: true,
        references: { model: 'catalog_categories', key: 'id' },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL',
      },
      sort_order: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
      },
      is_active: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true,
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

    // Indexes for catalog_categories
    await queryInterface.addIndex('catalog_categories', ['slug'], {
      unique: true,
      name: 'uq_catalog_categories_slug',
    });
    await queryInterface.addIndex('catalog_categories', ['merchant_type'], {
      name: 'idx_catalog_categories_merchant_type',
    });
    await queryInterface.addIndex('catalog_categories', ['parent_id'], {
      name: 'idx_catalog_categories_parent_id',
    });

    // 2. Extend catalog_items with category_id (nullable for existing items)
    await queryInterface.addColumn('catalog_items', 'category_id', {
      type: DataTypes.BIGINT.UNSIGNED,
      allowNull: true,
      references: { model: 'catalog_categories', key: 'id' },
      onUpdate: 'CASCADE',
      onDelete: 'SET NULL',
    });

    await queryInterface.addIndex('catalog_items', ['category_id'], {
      name: 'idx_catalog_items_category_id',
    });
  },

  async down(queryInterface: QueryInterface) {
    await queryInterface.removeIndex('catalog_items', 'idx_catalog_items_category_id');
    await queryInterface.removeColumn('catalog_items', 'category_id');
    await queryInterface.dropTable('catalog_categories');
  },
};

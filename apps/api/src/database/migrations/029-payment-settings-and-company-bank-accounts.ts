import { DataTypes, QueryInterface } from 'sequelize';

export default {
  name: '029-payment-settings-and-company-bank-accounts',

  async up(queryInterface: QueryInterface) {
    await queryInterface.createTable('payment_method_settings', {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        allowNull: false,
      },
      cod_enabled: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true,
      },
      bank_transfer_enabled: {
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

    // This table is intentionally a singleton configuration table.
    await queryInterface.bulkInsert('payment_method_settings', [
      {
        id: 1,
        cod_enabled: true,
        bank_transfer_enabled: true,
        created_at: new Date(),
        updated_at: new Date(),
      },
    ]);

    await queryInterface.createTable('company_bank_accounts', {
      id: {
        type: DataTypes.BIGINT.UNSIGNED,
        autoIncrement: true,
        primaryKey: true,
      },
      bank_name: {
        type: DataTypes.STRING(100),
        allowNull: false,
      },
      account_holder_name: {
        type: DataTypes.STRING(150),
        allowNull: false,
      },
      account_number: {
        type: DataTypes.STRING(64),
        allowNull: false,
      },
      branch: {
        type: DataTypes.STRING(100),
        allowNull: true,
      },
      instructions: {
        type: DataTypes.TEXT,
        allowNull: true,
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

    await queryInterface.addColumn(
  'customer_payments',
  'company_bank_account_id',
  {
    type: DataTypes.BIGINT.UNSIGNED,
    allowNull: true,
  },
);

await queryInterface.addConstraint('customer_payments', {
  fields: ['company_bank_account_id'],
  type: 'foreign key',
  name: 'fk_customer_payments_company_bank_account',
  references: {
    table: 'company_bank_accounts',
    field: 'id',
  },
  onUpdate: 'CASCADE',
  onDelete: 'SET NULL',
});

await queryInterface.addColumn(
  'customer_payments',
  'bank_account_bank_name',
  {
    type: DataTypes.STRING(100),
    allowNull: true,
  },
);

await queryInterface.addColumn(
  'customer_payments',
  'bank_account_holder_name',
  {
    type: DataTypes.STRING(150),
    allowNull: true,
  },
);

await queryInterface.addColumn(
  'customer_payments',
  'bank_account_number',
  {
    type: DataTypes.STRING(64),
    allowNull: true,
  },
);

await queryInterface.addColumn(
  'customer_payments',
  'bank_account_branch',
  {
    type: DataTypes.STRING(100),
    allowNull: true,
  },
);

await queryInterface.addColumn(
  'customer_payments',
  'bank_account_instructions',
  {
    type: DataTypes.TEXT,
    allowNull: true,
  },
);

    await queryInterface.addIndex('company_bank_accounts', ['is_active'], {
      name: 'idx_company_bank_accounts_is_active',
    });
  },

  async down(queryInterface: QueryInterface) {
  // Remove payment snapshot columns before dropping their referenced table.
  await queryInterface.removeColumn(
    'customer_payments',
    'bank_account_instructions',
  );

  await queryInterface.removeColumn(
    'customer_payments',
    'bank_account_branch',
  );

  await queryInterface.removeColumn(
    'customer_payments',
    'bank_account_number',
  );

  await queryInterface.removeColumn(
    'customer_payments',
    'bank_account_holder_name',
  );

  await queryInterface.removeColumn(
    'customer_payments',
    'bank_account_bank_name',
  );
  await queryInterface.removeConstraint(
  'customer_payments',
  'fk_customer_payments_company_bank_account',
);
  await queryInterface.removeColumn(
    'customer_payments',
    'company_bank_account_id',
  );

  await queryInterface.removeIndex(
    'company_bank_accounts',
    'idx_company_bank_accounts_is_active',
  );

  await queryInterface.dropTable('company_bank_accounts');
  await queryInterface.dropTable('payment_method_settings');
},
};
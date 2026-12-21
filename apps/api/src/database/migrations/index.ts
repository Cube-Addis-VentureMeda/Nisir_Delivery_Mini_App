// src/database/migrations/index.ts 
import { QueryInterface } from 'sequelize';
import m001 from './001-platform-pricing-rules';
import m002 from './002-customers';
import m003 from './003-staff-users';
import m004 from './004-drivers';
import m005 from './005-merchants';
import m006 from './006-catalog-items';
import m007 from './007-orders';
import m008 from './008-merchant-orders';
import m009 from './009-order-items';
import m010 from './010-customer-payments';
import m011 from './011-payment-refunds';
import m012 from './012-cash-collections';
import m013 from './013-cash-handovers';
import m014 from './014-cash-handover-items';
import m015 from './015-payout-accounts';
import m016 from './016-merchant-payouts';
import m017 from './017-merchant-payout-items';
import m018 from './018-driver-weekly-payments';
import m019 from './019-driver-weekly-payment-items';
import m020 from './020-driver-telegram';
import m021 from './021-payment-method-and-idempotency';
import m022 from './022-staff-roles';
import m023 from './023-payment-audit-staff';
import m024 from './024-audit-logs';
import m025 from './025-driver-telegram-link';
import m026 from './026-cash-collection-order-unique';
import m027 from './027-catalog-categories';
import m028 from './028-restaurant-communications';
import m029 from './029-payment-settings-and-company-bank-accounts';
import m030 from './030-customer-payment-bank-account-snapshot';
import m031 from './031-staff-operations-role';
import m032 from './032-driver-weekly-payment-cancellation';
import m033 from './033-customer-telegram-notifications';
import m034 from './034-secure-telegram-linking-and-outbox';
import m035 from './035-outbox-websocket-delivery-lock';
import m036 from './036-driver-telegram-chat-link-and-delivery';
import m037 from './037-customer-payment-rejection-details';
import m038 from './038-order-custody-timestamps';
import m039 from './039-merchant-fee-consent-snapshots';
import m040 from './040-order-pricing-rate-snapshots';
import m041 from './041-additional-restaurant-delivery-fee';
import m042 from './042-order-driver-assignment-history';
import m043 from './043-order-delivery-base-rate-snapshots';
import m044 from './044-restrict-order-payment-methods';
import m045 from './045-staff-role-enum-admin-operations';
import m046 from './046-staff-telegram-outbox-delivery';
import m047 from './047-maintenance-mode';
import m048 from './048-customer-saved-addresses';
import m049 from './049-order-delivery-landmark-optional';
import m050 from './050-driver-locations';

export interface Migration {
  name: string;
  up: (qi: QueryInterface) => Promise<void>;
  down: (qi: QueryInterface) => Promise<void>;
}

export const migrations: Migration[] = [
  m001, m002, m003, m004, m005, m006, m007, m008, m009,
  m010, m011, m012, m013, m014, m015, m016, m017, m018, m019, m020, m021, m022, m023,
  m024, m025, m026, m027, m028, m029, m030, m031, m032, m033, m034,m035, m036, m037, m038, m039, m040, m041, m042, m043,m044,m045,m046,m047,m048,m049,m050
];

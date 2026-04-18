export type Currency = 'USD' | 'GBP' | 'EUR' | 'NGN' | 'CAD' | 'AUD';

export interface Wallet {
  id: string;
  currency: Currency;
  balance: number;
  flag: string;
}

export interface Transaction {
  id: string;
  title: string;
  amount: number;
  currency: Currency;
  type: 'send' | 'receive' | 'fee' | 'topup';
  status: 'pending' | 'completed' | 'failed';
  date: string;
  icon?: string;
}

export interface Card {
  id: string;
  type: 'virtual' | 'physical';
  provider: 'VISA' | 'MASTERCARD';
  last4: string;
  expiry: string;
  status: 'active' | 'frozen' | 'cancelled';
  balance: number;
  currency: Currency;
}

export type ViewState = 'home' | 'cards' | 'recipients' | 'payments' | 'transfer';

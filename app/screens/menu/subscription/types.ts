export interface Plan {
  name: string;
  price: { monthly: number; yearly: number };
  features: string[];
  color: string;
  popular?: boolean;
}

export interface Plans {
  [key: string]: Plan;
}

export type BillingCycle = 'monthly' | 'yearly';

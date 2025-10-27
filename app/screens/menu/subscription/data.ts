import { Plans } from './types';

export const plans: Plans = {
  basic: {
    name: 'Basic',
    price: { monthly: 299, yearly: 2999 },
    features: [
      'HD Quality Streaming',
      'Access to Basic Content',
      '1 Device at a time',
      'Standard Support'
    ],
    color: '#6B7280'
  },
  premium: {
    name: 'Premium',
    price: { monthly: 599, yearly: 5999 },
    features: [
      '4K Ultra HD Quality',
      'Access to All Content',
      '2 Devices at a time',
      'Download for Offline',
      'Priority Support',
      'Early Access to New Releases'
    ],
    color: '#89D84F',
    popular: true
  },
  family: {
    name: 'Family',
    price: { monthly: 899, yearly: 8999 },
    features: [
      '4K Ultra HD Quality',
      'Access to All Content',
      '5 Devices at a time',
      'Download for Offline',
      'Kids Profile',
      'Parental Controls',
      'Priority Support',
      'Early Access to New Releases'
    ],
    color: '#F59E0B'
  }
};

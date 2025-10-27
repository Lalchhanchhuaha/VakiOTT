import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

interface BillingToggleProps {
  billingCycle: 'monthly' | 'yearly';
  onToggle: (cycle: 'monthly' | 'yearly') => void;
}

const BillingToggle: React.FC<BillingToggleProps> = ({ billingCycle, onToggle }) => {
  return (
    <View className="bg-gray-800 rounded-lg p-4 mb-6">
      <Text className="text-white text-lg font-bold mb-4 text-center">Choose Billing Cycle</Text>
      <View className="flex-row bg-gray-700 rounded-lg p-1">
        <TouchableOpacity
          onPress={() => onToggle('monthly')}
          className={`flex-1 py-3 rounded-lg ${
            billingCycle === 'monthly' ? 'bg-[#89D84F]' : 'bg-transparent'
          }`}
        >
          <Text className={`text-center font-medium ${
            billingCycle === 'monthly' ? 'text-white' : 'text-gray-400'
          }`}>
            Monthly
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => onToggle('yearly')}
          className={`flex-1 py-3 rounded-lg ${
            billingCycle === 'yearly' ? 'bg-[#89D84F]' : 'bg-transparent'
          }`}
        >
          <Text className={`text-center font-medium ${
            billingCycle === 'yearly' ? 'text-white' : 'text-gray-400'
          }`}>
            Yearly
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default BillingToggle;

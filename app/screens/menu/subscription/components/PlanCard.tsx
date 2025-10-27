import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

interface Plan {
  name: string;
  price: { monthly: number; yearly: number };
  features: string[];
  color: string;
  popular?: boolean;
}

interface PlanCardProps {
  planType: string;
  plan: Plan;
  isSelected: boolean;
  billingCycle: 'monthly' | 'yearly';
  onSelect: (planType: string) => void;
  onSubscribe: (planType: string) => void;
}

const PlanCard: React.FC<PlanCardProps> = ({
  planType,
  plan,
  isSelected,
  billingCycle,
  onSelect,
  onSubscribe,
}) => {
  const price = billingCycle === 'monthly' ? plan.price.monthly : plan.price.yearly;
  const period = billingCycle === 'monthly' ? 'month' : 'year';
  const yearlyDiscount = billingCycle === 'yearly' 
    ? Math.round((1 - (plan.price.yearly / (plan.price.monthly * 12))) * 100) 
    : 0;

  return (
    <TouchableOpacity
      onPress={() => onSelect(planType)}
      className={`relative p-6 rounded-xl mb-4 border-2 ${
        isSelected ? 'border-[#89D84F]' : 'border-gray-700'
      }`}
      style={{ backgroundColor: '#1F2937' }}
    >
      {plan.popular && (
        <View className="absolute -top-3 left-1/2 transform -translate-x-1/2">
          <View className="bg-[#89D84F] px-4 py-1 rounded-full">
            <Text className="text-white text-xs font-bold">MOST POPULAR</Text>
          </View>
        </View>
      )}

      <View className="items-center mb-4">
        <Text className="text-white text-2xl font-bold mb-2">{plan.name}</Text>
        <View className="flex-row items-baseline">
          <Text className="text-white text-4xl font-bold">₹{price}</Text>
          <Text className="text-gray-400 text-lg ml-1">/{period}</Text>
        </View>
        {billingCycle === 'yearly' && yearlyDiscount > 0 && (
          <Text className="text-[#89D84F] text-sm font-medium mt-1">
            Save {yearlyDiscount}% with yearly billing
          </Text>
        )}
      </View>

      <View className="space-y-3">
        {plan.features.map((feature, index) => (
          <View key={index} className="flex-row items-center">
            <Icon name="check" size={16} color="#89D84F" />
            <Text className="text-gray-300 text-sm ml-3 flex-1">{feature}</Text>
          </View>
        ))}
      </View>

      <TouchableOpacity
        onPress={() => onSubscribe(planType)}
        className={`mt-6 py-3 rounded-lg ${
          isSelected ? 'bg-[#89D84F]' : 'bg-gray-600'
        }`}
      >
        <Text className="text-white text-center font-bold">
          {isSelected ? 'Current Plan' : 'Choose Plan'}
        </Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
};

export default PlanCard;

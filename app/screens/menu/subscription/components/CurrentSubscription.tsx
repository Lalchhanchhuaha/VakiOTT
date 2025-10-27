import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const CurrentSubscription: React.FC = () => {
  return (
    <View className="bg-gray-800 rounded-lg p-4 mb-6">
      <View className="flex-row items-center mb-3">
        <Icon name="card-membership" size={24} color="#89D84F" />
        <Text className="text-white text-lg font-bold ml-2">Current Subscription</Text>
      </View>
      
      <View className="flex-row items-center justify-between">
        <View>
          <Text className="text-white font-medium">Premium Plan</Text>
          <Text className="text-gray-400 text-sm">Renews on Dec 15, 2024</Text>
        </View>
        <View className="items-end">
          <Text className="text-[#89D84F] font-bold">₹599/month</Text>
          <TouchableOpacity>
            <Text className="text-[#89D84F] text-sm">Manage</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default CurrentSubscription;

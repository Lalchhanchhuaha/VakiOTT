import React from 'react';
import { View, Text } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const FeaturesSection: React.FC = () => {
  return (
    <View className="bg-gray-800 rounded-lg p-4 mb-6">
      <Text className="text-white text-lg font-bold mb-4">Why Choose Vaki OTT?</Text>
      
      <View className="space-y-4">
        <View className="flex-row items-start">
          <View className="w-8 h-8 bg-[#89D84F] rounded-full items-center justify-center mr-3">
            <Icon name="high-quality" size={16} color="white" />
          </View>
          <View className="flex-1">
            <Text className="text-white font-medium">Premium Quality</Text>
            <Text className="text-gray-400 text-sm">4K Ultra HD streaming with Dolby Atmos sound</Text>
          </View>
        </View>

        <View className="flex-row items-start">
          <View className="w-8 h-8 bg-[#89D84F] rounded-full items-center justify-center mr-3">
            <Icon name="download" size={16} color="white" />
          </View>
          <View className="flex-1">
            <Text className="text-white font-medium">Download & Watch Offline</Text>
            <Text className="text-gray-400 text-sm">Download your favorite content and watch anywhere</Text>
          </View>
        </View>

        <View className="flex-row items-start">
          <View className="w-8 h-8 bg-[#89D84F] rounded-full items-center justify-center mr-3">
            <Icon name="devices" size={16} color="white" />
          </View>
          <View className="flex-1">
            <Text className="text-white font-medium">Multiple Devices</Text>
            <Text className="text-gray-400 text-sm">Watch on phone, tablet, TV, and computer</Text>
          </View>
        </View>

        <View className="flex-row items-start">
          <View className="w-8 h-8 bg-[#89D84F] rounded-full items-center justify-center mr-3">
            <Icon name="new-releases" size={16} color="white" />
          </View>
          <View className="flex-1">
            <Text className="text-white font-medium">Early Access</Text>
            <Text className="text-gray-400 text-sm">Get new releases before anyone else</Text>
          </View>
        </View>
      </View>
    </View>
  );
};

export default FeaturesSection;

import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StatusBar,
  Image,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialIcons';
import AuthButton from '../components/AuthButton';

const WelcomePage = ({ navigation }: any) => {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" backgroundColor="#0A0A0A" />
      <SafeAreaView className="flex-1 bg-[#0A0A0A]">
        <View className="flex-1 px-6">
          {/* Logo and Hero Section */}
          <View className="flex-1 justify-center items-center">
            <View className="w-32 h-32 bg-[#89D84F] rounded-full items-center justify-center mb-8">
              <Icon name="movie" size={60} color="#000" />
            </View>
            
            <Text className="text-white text-3xl font-bold text-center mb-4">
              Welcome to VakiApp
            </Text>
            
            <Text className="text-gray-400 text-center text-lg leading-6 mb-12">
              Your ultimate destination for movies, series, and entertainment. 
              Discover, watch, and enjoy unlimited content.
            </Text>

            {/* Features */}
            <View className="w-full mb-12">
              <View className="flex-row items-center mb-4">
                <Icon name="high-quality" size={24} color="#89D84F" />
                <Text className="text-white text-base ml-3">4K Ultra HD Streaming</Text>
              </View>
              <View className="flex-row items-center mb-4">
                <Icon name="download" size={24} color="#89D84F" />
                <Text className="text-white text-base ml-3">Offline Downloads</Text>
              </View>
              <View className="flex-row items-center mb-4">
                <Icon name="devices" size={24} color="#89D84F" />
                <Text className="text-white text-base ml-3">Watch on Any Device</Text>
              </View>
              <View className="flex-row items-center">
                <Icon name="favorite" size={24} color="#89D84F" />
                <Text className="text-white text-base ml-3">Personalized Recommendations</Text>
              </View>
            </View>
          </View>

          {/* Action Buttons */}
          <View className="pb-8">
            <AuthButton
              title="Get Started"
              onPress={() => navigation.navigate('Signup')}
              variant="primary"
            />
            
            <TouchableOpacity
              className="mt-4 py-3"
              onPress={() => navigation.navigate('Login')}
            >
              <Text className="text-[#89D84F] text-center text-base font-semibold">
                Already have an account? Sign In
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

export default WelcomePage;

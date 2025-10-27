import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  StatusBar,
  Alert,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';
import type { NavigationProp } from '@react-navigation/native';
import { useSavedVideos } from '../../../contexts/SavedVideosContext';
import { useAuth } from '../../../contexts/AuthContext';

const Logout = () => {
  const navigation = useNavigation<NavigationProp<any>>();
  const { clearSavedVideos } = useSavedVideos();
  const { logout } = useAuth();
  const [showLogoutModal, setShowLogoutModal] = useState(true);

  const handleLogout = async () => {
    try {
      // Clear saved videos data
      clearSavedVideos();
      
      // Firebase logout
      await logout();
      
      // Show success message
      Alert.alert(
        'Logged Out',
        'You have been successfully logged out.',
        [
          {
            text: 'OK',
            onPress: () => {
              // Navigate to login screen
              navigation.reset({
                index: 0,
                routes: [{ name: 'Login' }],
              });
            },
          },
        ]
      );
    } catch (error) {
      console.error('Logout error:', error);
      Alert.alert('Error', 'Failed to logout. Please try again.');
    }
  };

  const handleCancel = () => {
    setShowLogoutModal(false);
    navigation.goBack();
  };

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" backgroundColor="#0A0A0A" />
      <SafeAreaView className="flex-1 bg-[#0A0A0A]">
        <Modal
          visible={showLogoutModal}
          transparent={true}
          animationType="fade"
          onRequestClose={handleCancel}
        >
          <View className="flex-1 bg-black/50 justify-center items-center px-6">
            <View className="bg-[#1A1A1A] rounded-2xl p-6 w-full max-w-sm">
              {/* Header */}
              <View className="items-center mb-6">
                <View className="w-16 h-16 bg-red-500/20 rounded-full items-center justify-center mb-4">
                  <Icon name="logout" size={32} color="#EF4444" />
                </View>
                <Text className="text-white text-xl font-bold mb-2">Logout</Text>
                <Text className="text-gray-400 text-center leading-5">
                  Are you sure you want to logout? You'll need to sign in again to access your account.
                </Text>
              </View>

              {/* Action Buttons */}
              <View className="space-y-3">
                <TouchableOpacity
                  className="bg-red-500 rounded-lg py-3 px-6 flex-row items-center justify-center"
                  onPress={handleLogout}
                  activeOpacity={0.8}
                >
                  <Icon name="logout" size={20} color="#fff" />
                  <Text className="text-white font-semibold ml-2">Yes, Logout</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  className="bg-gray-700 rounded-lg py-3 px-6 flex-row items-center justify-center"
                  onPress={handleCancel}
                  activeOpacity={0.8}
                >
                  <Icon name="cancel" size={20} color="#fff" />
                  <Text className="text-white font-semibold ml-2">Cancel</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

export default Logout;
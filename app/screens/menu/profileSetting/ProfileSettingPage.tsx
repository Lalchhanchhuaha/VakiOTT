import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Image,
  Switch,
  Alert,
  StatusBar,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialIcons';

const ProfileSettingPage = () => {
  const [profile, setProfile] = useState({
    name: 'Vaki User',
    email: 'user@vaki.com',
    phone: '+91 9876543210',
    bio: 'Movie and series enthusiast',
    location: 'Mumbai, India',
  });

  const [preferences, setPreferences] = useState({
    notifications: true,
    autoPlay: false,
    dataSaver: true,
    darkMode: true,
    language: 'English',
  });

  const [isEditing, setIsEditing] = useState(false);

  const handleSaveProfile = () => {
    setIsEditing(false);
    Alert.alert('Success', 'Profile updated successfully!');
  };

  const handleChangePreference = (key: string, value: boolean) => {
    setPreferences(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const renderProfileSection = () => (
    <View className="bg-gray-800 rounded-lg p-4 mb-4">
      <View className="flex-row items-center mb-4">
        <Icon name="person" size={24} color="#89D84F" />
        <Text className="text-white text-lg font-bold ml-2">Profile Information</Text>
      </View>

      {/* Profile Picture */}
      <View className="items-center mb-4">
        <View className="w-20 h-20 bg-gray-600 rounded-full items-center justify-center mb-2">
          <Image
            source={require('../../../../assets/images/logo.png')}
            className="w-16 h-16 rounded-full"
            resizeMode="cover"
          />
        </View>
        <TouchableOpacity className="bg-[#89D84F] px-4 py-2 rounded-full">
          <Text className="text-white text-sm font-medium">Change Photo</Text>
        </TouchableOpacity>
      </View>

      {/* Profile Fields */}
      <View className="space-y-3">
        <View>
          <Text className="text-gray-400 text-sm mb-1">Full Name</Text>
          <TextInput
            className="bg-gray-700 text-white px-3 py-2 rounded-lg"
            value={profile.name}
            onChangeText={(text) => setProfile(prev => ({ ...prev, name: text }))}
            editable={isEditing}
            placeholder="Enter your name"
            placeholderTextColor="#666"
          />
        </View>

        <View>
          <Text className="text-gray-400 text-sm mb-1">Email</Text>
          <TextInput
            className="bg-gray-700 text-white px-3 py-2 rounded-lg"
            value={profile.email}
            onChangeText={(text) => setProfile(prev => ({ ...prev, email: text }))}
            editable={isEditing}
            placeholder="Enter your email"
            placeholderTextColor="#666"
            keyboardType="email-address"
          />
        </View>

        <View>
          <Text className="text-gray-400 text-sm mb-1">Phone Number</Text>
          <TextInput
            className="bg-gray-700 text-white px-3 py-2 rounded-lg"
            value={profile.phone}
            onChangeText={(text) => setProfile(prev => ({ ...prev, phone: text }))}
            editable={isEditing}
            placeholder="Enter your phone number"
            placeholderTextColor="#666"
            keyboardType="phone-pad"
          />
        </View>

        <View>
          <Text className="text-gray-400 text-sm mb-1">Bio</Text>
          <TextInput
            className="bg-gray-700 text-white px-3 py-2 rounded-lg"
            value={profile.bio}
            onChangeText={(text) => setProfile(prev => ({ ...prev, bio: text }))}
            editable={isEditing}
            placeholder="Tell us about yourself"
            placeholderTextColor="#666"
            multiline
            numberOfLines={3}
          />
        </View>

        <View>
          <Text className="text-gray-400 text-sm mb-1">Location</Text>
          <TextInput
            className="bg-gray-700 text-white px-3 py-2 rounded-lg"
            value={profile.location}
            onChangeText={(text) => setProfile(prev => ({ ...prev, location: text }))}
            editable={isEditing}
            placeholder="Enter your location"
            placeholderTextColor="#666"
          />
        </View>
      </View>

      {/* Edit/Save Buttons */}
      <View className="flex-row justify-end mt-4">
        {isEditing ? (
          <TouchableOpacity
            onPress={handleSaveProfile}
            className="bg-[#89D84F] px-6 py-2 rounded-full"
          >
            <Text className="text-white font-medium">Save Changes</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            onPress={() => setIsEditing(true)}
            className="bg-gray-600 px-6 py-2 rounded-full"
          >
            <Text className="text-white font-medium">Edit Profile</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );

  const renderPreferencesSection = () => (
    <View className="bg-gray-800 rounded-lg p-4 mb-4">
      <View className="flex-row items-center mb-4">
        <Icon name="settings" size={24} color="#89D84F" />
        <Text className="text-white text-lg font-bold ml-2">Preferences</Text>
      </View>

      <View className="space-y-4">
        <View className="flex-row items-center justify-between">
          <View className="flex-1">
            <Text className="text-white font-medium">Push Notifications</Text>
            <Text className="text-gray-400 text-sm">Receive notifications for new content</Text>
          </View>
          <Switch
            value={preferences.notifications}
            onValueChange={(value) => handleChangePreference('notifications', value)}
            trackColor={{ false: '#374151', true: '#89D84F' }}
            thumbColor={preferences.notifications ? '#fff' : '#9CA3AF'}
          />
        </View>

        <View className="flex-row items-center justify-between">
          <View className="flex-1">
            <Text className="text-white font-medium">Auto Play Videos</Text>
            <Text className="text-gray-400 text-sm">Automatically play videos in feed</Text>
          </View>
          <Switch
            value={preferences.autoPlay}
            onValueChange={(value) => handleChangePreference('autoPlay', value)}
            trackColor={{ false: '#374151', true: '#89D84F' }}
            thumbColor={preferences.autoPlay ? '#fff' : '#9CA3AF'}
          />
        </View>

        <View className="flex-row items-center justify-between">
          <View className="flex-1">
            <Text className="text-white font-medium">Data Saver</Text>
            <Text className="text-gray-400 text-sm">Reduce data usage for streaming</Text>
          </View>
          <Switch
            value={preferences.dataSaver}
            onValueChange={(value) => handleChangePreference('dataSaver', value)}
            trackColor={{ false: '#374151', true: '#89D84F' }}
            thumbColor={preferences.dataSaver ? '#fff' : '#9CA3AF'}
          />
        </View>

        <View className="flex-row items-center justify-between">
          <View className="flex-1">
            <Text className="text-white font-medium">Dark Mode</Text>
            <Text className="text-gray-400 text-sm">Use dark theme for the app</Text>
          </View>
          <Switch
            value={preferences.darkMode}
            onValueChange={(value) => handleChangePreference('darkMode', value)}
            trackColor={{ false: '#374151', true: '#89D84F' }}
            thumbColor={preferences.darkMode ? '#fff' : '#9CA3AF'}
          />
        </View>
      </View>
    </View>
  );

  const renderAccountSection = () => (
    <View className="bg-gray-800 rounded-lg p-4 mb-4">
      <View className="flex-row items-center mb-4">
        <Icon name="account-circle" size={24} color="#89D84F" />
        <Text className="text-white text-lg font-bold ml-2">Account</Text>
      </View>

      <View className="space-y-3">
        <TouchableOpacity className="flex-row items-center justify-between py-3">
          <View className="flex-row items-center">
            <Icon name="language" size={20} color="#9CA3AF" />
            <Text className="text-white ml-3">Language</Text>
          </View>
          <View className="flex-row items-center">
            <Text className="text-gray-400 mr-2">{preferences.language}</Text>
            <Icon name="chevron-right" size={20} color="#9CA3AF" />
          </View>
        </TouchableOpacity>

        <TouchableOpacity className="flex-row items-center justify-between py-3">
          <View className="flex-row items-center">
            <Icon name="lock" size={20} color="#9CA3AF" />
            <Text className="text-white ml-3">Change Password</Text>
          </View>
          <Icon name="chevron-right" size={20} color="#9CA3AF" />
        </TouchableOpacity>

        <TouchableOpacity className="flex-row items-center justify-between py-3">
          <View className="flex-row items-center">
            <Icon name="download" size={20} color="#9CA3AF" />
            <Text className="text-white ml-3">Download Settings</Text>
          </View>
          <Icon name="chevron-right" size={20} color="#9CA3AF" />
        </TouchableOpacity>

        <TouchableOpacity className="flex-row items-center justify-between py-3">
          <View className="flex-row items-center">
            <Icon name="delete" size={20} color="#EF4444" />
            <Text className="text-red-400 ml-3">Delete Account</Text>
          </View>
          <Icon name="chevron-right" size={20} color="#9CA3AF" />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" backgroundColor="#0A0A0A" />
      <SafeAreaView className="flex-1 bg-[#0A0A0A]">
        {/* Header
        <View className="flex-row items-center justify-between px-4 py-3 border-b border-gray-800">
          <View className="flex-row items-center">
            <Icon name="person" size={24} color="#89D84F" />
            <Text className="text-white text-xl font-bold ml-2">Profile Settings</Text>
          </View>
        </View> */}

        {/* Content */}
        <ScrollView className="flex-1 px-4 py-4" showsVerticalScrollIndicator={false}>
          {renderProfileSection()}
          {renderPreferencesSection()}
          {renderAccountSection()}
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

export default ProfileSettingPage;
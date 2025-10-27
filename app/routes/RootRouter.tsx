import {NavigationContainer} from '@react-navigation/native';
import React from 'react';
import { View, Text, ActivityIndicator } from 'react-native';
import AppRoutes from './appRoutes/AppRoutes';
import { SavedVideosProvider } from '../contexts/SavedVideosContext';
import { AuthProvider, useAuth } from '../contexts/AuthContext';

const AppContent = () => {
  const { loading } = useAuth();

  if (loading) {
    return (
      <View className="flex-1 bg-[#0A0A0A] justify-center items-center">
        <ActivityIndicator size="large" color="#89D84F" />
        <Text className="text-white mt-4 text-lg">Loading...</Text>
      </View>
    );
  }

  return <AppRoutes />;
};

const RootRouter = () => {
    return (
        <AuthProvider>
            <SavedVideosProvider>
                <NavigationContainer>
                    <AppContent />
                </NavigationContainer>
            </SavedVideosProvider>
        </AuthProvider>
  );
};

export default RootRouter;
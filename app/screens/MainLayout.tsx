import React, { useState, useEffect } from 'react';
import { View } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import BottomNav from '../../components/BottomNav';
import LandingPage from './home/LandingPage';
import ReelsPage from './home/reels/ReelsPage';

const MainLayout = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const [activeTab, setActiveTab] = useState('Home');

  // Update active tab when route changes
  useEffect(() => {
    if (route.name === 'Home' || route.name === 'Reels') {
      setActiveTab(route.name);
    }
  }, [route.name]);

  const renderScreen = () => {
    switch (route.name) {
      case 'Home':
        return <LandingPage navigation={navigation} />;
      case 'Reels':
        return <ReelsPage />;
      default:
        return <LandingPage navigation={navigation} />;
    }
  };

  return (
    <View style={{ flex: 1 }}>
      {renderScreen()}
      <View style={{ position: 'absolute', bottom: 0, left: 0, right: 0, zIndex: 1000 }}>
        <BottomNav activeTab={activeTab} />
      </View>
    </View>
  );
};

export default MainLayout;

import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  FlatList, 
  TouchableOpacity, 
  Image, 
  Dimensions,
  StatusBar 
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NavigationProp } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { reelsData } from '../../home/reels/data';
import { Reel } from '../../home/reels/types';
import { useSavedVideos } from '../../../contexts/SavedVideosContext';

const { width: screenWidth } = Dimensions.get('window');

const SavedPage = () => {
  const { savedVideos, isSaved } = useSavedVideos();
  const [savedReels, setSavedReels] = useState<Reel[]>([]);
  const navigation = useNavigation<NavigationProp<any>>();

  // Filter saved reels
  useEffect(() => {
    const saved = reelsData.filter(reel => isSaved(reel.id));
    setSavedReels(saved);
  }, [savedVideos, isSaved]);

  const handleReelPress = (reel: Reel) => {
    // Find the index of this reel in the full reelsData array
    const reelIndex = reelsData.findIndex(r => r.id === reel.id);
    
    // Navigate to ReelsPage and pass the starting index
    navigation.navigate('Reels', { 
      startIndex: reelIndex,
      fromSaved: true 
    });
  };

  const renderSavedReel = ({ item }: { item: Reel }) => {
    const itemWidth = (screenWidth - 36) / 3; // 3 columns with gaps
    
    return (
      <TouchableOpacity
        onPress={() => handleReelPress(item)}
        className="mb-2"
        style={{ width: itemWidth }}
        activeOpacity={0.8}
      >
        <View className="relative">
          <Image
            source={item.videoUrl}
            style={{
              width: itemWidth,
              height: itemWidth, // Square aspect ratio
            }}
            resizeMode="cover"
          />
          
          {/* Play overlay */}
          <View className="absolute inset-0 justify-center items-center bg-black/20 rounded-lg">
            <View className="w-8 h-8 bg-white/90 rounded-full justify-center items-center">
              <Icon name="play-arrow" size={16} color="#000" />
            </View>
          </View>

          {/* Saved indicator */}
          <View className="absolute top-1 right-1">
            <View className="w-5 h-5 bg-[#89D84F] rounded-full justify-center items-center">
              <Icon name="bookmark" size={10} color="white" />
            </View>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  const renderEmptyState = () => (
    <View className="flex-1 justify-center items-center px-8">
      <Icon name="bookmark-border" size={80} color="#666" />
      <Text className="text-white text-xl font-bold mt-4 text-center">
        No Saved Videos
      </Text>
      <Text className="text-gray-400 text-base mt-2 text-center">
        Videos you save will appear here
      </Text>
    </View>
  );

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" backgroundColor="#0A0A0A" />
      <SafeAreaView className="flex-1 bg-[#0A0A0A]">
        {/* Header */}
        {/* <View className="flex-row items-center justify-between px-4 py-3 border-b border-gray-800">
          <View className="flex-row items-center">
            <Icon name="bookmark" size={24} color="#89D84F" />
            <Text className="text-white text-xl font-bold ml-2">Saved Videos</Text>
          </View>
          <Text className="text-gray-400 text-sm">
            {savedReels.length} saved
          </Text>
        </View> */}

        {/* Content */}
        {savedReels.length > 0 ? (
          <FlatList
            data={savedReels}
            renderItem={renderSavedReel}
            keyExtractor={(item) => `saved-${item.id}`}
            numColumns={3}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ 
              paddingVertical: 16,
              paddingHorizontal: 16,
              gap: 8
            }}
            columnWrapperStyle={{ justifyContent: 'space-between' }}
          />
        ) : (
          renderEmptyState()
        )}
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

export default SavedPage;
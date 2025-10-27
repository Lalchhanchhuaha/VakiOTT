import React from 'react';
import { View, Text, FlatList, Image, TouchableOpacity } from 'react-native';

interface RecentSearchesProps {
  recentSearches: any[];
  onItemPress: (item: any) => void;
}

const RecentSearches = ({ recentSearches, onItemPress }: RecentSearchesProps) => {
  const renderRecentSearchItem = ({ item }: { item: any }) => {
    // Check if item exists and has required properties
    if (!item || !item.image) {
      return (
        <View className="mr-3" style={{ width: 120 }}>
          <View style={{ width: 120, height: 180, backgroundColor: '#333', borderRadius: 8, justifyContent: 'center', alignItems: 'center' }}>
            <Text style={{ color: '#666', fontSize: 12 }}>No Image</Text>
          </View>
          <Text className="text-white text-xs mt-2 text-center" numberOfLines={2}>
            {item?.title || 'Unknown Title'}
          </Text>
        </View>
      );
    }

    return (
      <TouchableOpacity
        onPress={() => onItemPress(item)}
        className="mr-3"
        style={{ width: 120 }}
      >
        <Image
          source={typeof item.image === 'string' ? { uri: item.image } : item.image}
          className="rounded-lg"
          style={{
            width: 120,
            height: 180, // 2:3 aspect ratio
          }}
          resizeMode="cover"
        />
        <Text className="text-white text-xs mt-2 text-center" numberOfLines={2}>
          {item.title}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <View className="mb-6">
      <Text className="text-[#89D84F] text-lg font-bold mb-3">Recent searches</Text>
      <FlatList
        data={recentSearches}
        renderItem={renderRecentSearchItem}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => `recent-${item.id}`}
        contentContainerStyle={{ paddingRight: 20 }}
      />
    </View>
  );
};

export default RecentSearches;

import React from 'react';
import { View, Text, Image, TouchableOpacity, Dimensions } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const { width: screenWidth } = Dimensions.get('window');
const itemWidth = (screenWidth - 35) / 3; // 3 columns for small items with smaller gaps

interface SearchResultsProps {
  filteredContent: any[];
  searchQuery: string;
  onItemPress: (item: any) => void;
}

const SearchResults = ({ filteredContent, searchQuery, onItemPress }: SearchResultsProps) => {
  const renderContentItem = ({ item, index }: { item: any, index: number }) => {
    // Check if item exists and has required properties
    if (!item || !item.image) {
      return (
        <View style={{ width: itemWidth, height: itemWidth * 1.18, backgroundColor: '#333', borderRadius: 8, justifyContent: 'center', alignItems: 'center' }}>
          <Text style={{ color: '#666', fontSize: 12 }}>No Image</Text>
        </View>
      );
    }

    return (
      <TouchableOpacity
        onPress={() => onItemPress(item)}
        style={{ width: itemWidth }}
      >
        <Image
          source={typeof item.image === 'string' ? { uri: item.image } : item.image}
          className="rounded-lg"
          style={{
            width: itemWidth,
            height: itemWidth * 1.18, // Almost square aspect ratio
          }}
          resizeMode="cover"
        />
      </TouchableOpacity>
    );
  };

  if (filteredContent.length === 0) {
    return (
      <View className="flex-1 justify-center items-center py-20">
        <Icon name="search-off" size={64} color="#666" />
        <Text className="text-gray-400 text-lg mt-4 text-center">
          No results found for "{searchQuery}"
        </Text>
        <Text className="text-gray-500 text-sm mt-2 text-center">
          Try searching with different keywords
        </Text>
      </View>
    );
  }

  return (
    <>
      <View className="mb-4">
        <Text className="text-white text-lg font-bold">
          Search Results ({filteredContent.length})
        </Text>
      </View>
      <View>
        {filteredContent.map((item, index) => (
          <View key={`${item.type}-${item.id}`} className="mb-1">
            {renderContentItem({ item, index })}
          </View>
        ))}
      </View>
    </>
  );
};

export default SearchResults;

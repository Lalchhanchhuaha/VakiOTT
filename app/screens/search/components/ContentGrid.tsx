import React from 'react';
import { View, Text, Image, TouchableOpacity, Dimensions } from 'react-native';

const { width: screenWidth } = Dimensions.get('window');
const itemWidth = (screenWidth - 35) / 3; // 3 columns for small items with smaller gaps
const largeItemWidth = (screenWidth - 29) * 2 / 3; // 2/3 width for large items with smaller gaps

interface ContentGridProps {
  allContent: any[];
  onItemPress: (item: any) => void;
}

const ContentGrid = ({ allContent, onItemPress }: ContentGridProps) => {
  const renderContentItem = ({ item, index }: { item: any, index: number }) => {
    // Check if item exists and has required properties
    if (!item || !item.image) {
      return (
        <View style={{ width: itemWidth, height: itemWidth * 1.18, backgroundColor: '#333', borderRadius: 8, justifyContent: 'center', alignItems: 'center' }}>
          <Text style={{ color: '#666', fontSize: 12 }}>No Image</Text>
        </View>
      );
    }

    // Create a dynamic layout pattern
    const isLargeItem = index === 3; // 4th item (index 3) is large
    
    if (isLargeItem) {
      return (
        <TouchableOpacity
          onPress={() => onItemPress(item)}
          style={{ width: largeItemWidth }}
        >
          <Image
            source={typeof item.image === 'string' ? { uri: item.image } : item.image}
            className="rounded-lg"
            style={{
              width: largeItemWidth,
              height: largeItemWidth * 1.177, // Slightly different aspect ratio for large items
            }}
            resizeMode="cover"
          />
        </TouchableOpacity>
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

  return (
    <View>
      <Text className="text-[#89D84F] text-lg font-bold mb-4">Suggested for you</Text>
      <View>
        {/* Row 1: 3 small items */}
        <View className="flex-row mb-1" style={{ gap: 4 }}>
          {allContent.slice(0, 3).map((item, index) => (
            <View key={`${item.type}-${item.id}`} style={{ width: itemWidth }}>
              {renderContentItem({ item, index })}
            </View>
          ))}
        </View>
        
        {/* Row 2: 1 large item + 2 small items */}
        <View className="flex-row mb-1" style={{ gap: 4, alignItems: 'flex-start' }}>
          <View style={{ width: largeItemWidth }}>
            {renderContentItem({ item: allContent[3], index: 3 })}
          </View>
          <View style={{ width: itemWidth, gap: 4 }}>
            <View>
              {renderContentItem({ item: allContent[4], index: 4 })}
            </View>
            <View>
              {renderContentItem({ item: allContent[5], index: 5 })}
            </View>
          </View>
        </View>
        
        {/* Row 3: 3 small items */}
        <View className="flex-row mb-1" style={{ gap: 4 }}>
          {allContent.slice(6, 9).map((item, index) => (
            <View key={`${item.type}-${item.id}`} style={{ width: itemWidth }}>
              {renderContentItem({ item, index: index + 6 })}
            </View>
          ))}
        </View>
      </View>
    </View>
  );
};

export default ContentGrid;

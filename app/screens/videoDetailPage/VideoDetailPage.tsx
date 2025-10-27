import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  ImageBackground,
  StatusBar,
  Dimensions,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialIcons';
import FirestoreService, { ContentItem } from '../../services/FirestoreService';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

interface VideoDetailPageProps {
  route?: {
    params?: {
      videoId?: string;
      contentType?: 'movies' | 'series' | 'short_film' | 'documentary';
      videoData?: ContentItem;
    };
  };
  navigation?: any;
}

const VideoDetailPage: React.FC<VideoDetailPageProps> = ({ route, navigation }) => {
  const videoId = route?.params?.videoId || '1';
  const contentType = route?.params?.contentType || 'movies';
  const passedVideoData = route?.params?.videoData;
  
  const [videoData, setVideoData] = useState<ContentItem | null>(passedVideoData || null);
  const [loading, setLoading] = useState(!passedVideoData);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!passedVideoData && videoId) {
      fetchVideoData();
    }
  }, [videoId, contentType, passedVideoData]);

  const fetchVideoData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const data = await FirestoreService.getContentById(videoId, contentType);
      if (data) {
        setVideoData(data);
      } else {
        setError('Content not found');
      }
    } catch (err) {
      console.error('Error fetching video data:', err);
      setError('Failed to load content');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <SafeAreaView className="flex-1 bg-[#0A0A0A]">
        <StatusBar barStyle="light-content" backgroundColor="#0A0A0A" />
        <View className="flex-1 justify-center items-center">
          <ActivityIndicator size="large" color="#89D84F" />
          <Text className="text-white mt-4 text-lg">Loading content...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (error || !videoData) {
    return (
      <SafeAreaView className="flex-1 bg-[#0A0A0A]">
        <StatusBar barStyle="light-content" backgroundColor="#0A0A0A" />
        <View className="flex-1 justify-center items-center px-6">
          <Text className="text-red-400 text-center text-lg mb-4">
            {error || 'Content not found'}
          </Text>
          <TouchableOpacity 
            className="bg-[#89D84F] px-6 py-3 rounded-lg"
            onPress={() => navigation?.goBack()}
          >
            <Text className="text-black font-semibold">Go Back</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  // Helper function to render stars
  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <Icon key={i} name="star" size={30} color="#FFD700" className="mr-1" />
      );
    }

    if (hasHalfStar) {
      stars.push(
        <Icon key="half" name="star-half" size={30} color="#FFD700" className="mr-1" />
      );
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(
        <Icon key={`empty-${i}`} name="star-border" size={30} color="#FFD700" className="mr-1" />
      );
    }

    return stars;
  };

  // Helper function to render cast members
  const renderCastMember = (member: any, index: number) => (
    <View key={index} className="items-center mr-6">
      <Image
        source={{ uri: member.image || member.avatar }}
        className="w-16 h-16 rounded-full mb-3"
        resizeMode="cover"
      />
      <Text className="text-white text-sm text-center w-20 font-medium" numberOfLines={2}>
        {member.name}
      </Text>
      <Text className="text-gray-400 text-xs text-center w-20" numberOfLines={1}>
        {member.role}
      </Text>
    </View>
  );

  return (
    <SafeAreaView className="flex-1 bg-black">
      <StatusBar barStyle="light-content" backgroundColor="#000" />
      
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Hero Section - Full Screen Background */}
        <View className="relative" style={{ height: screenHeight * 0.55 }}>
          {/* Main Background Image */}
          <ImageBackground
            source={{ uri: videoData.image || videoData.poster }}
            className="w-full h-full"
            resizeMode="cover"
            blurRadius={2}
          >
            {/* Dark Gradient Overlay */}
            <View className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-black/80" />
          </ImageBackground>
          
          {/* Foreground Image Card */}
          <View className="absolute top-20 left-0 right-0 items-center" style={{ zIndex: 10 }}>
            <Image
              source={{ uri: videoData.image || videoData.poster }}
              className="w-80 h-96 rounded-lg shadow-lg"
              resizeMode="cover"
              style={{
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.3,
                shadowRadius: 8,
                // Remove 'elevation' from Image style as it's not supported
              }}
            />
          </View>
          {/* Back Button */}
          <TouchableOpacity
            className="absolute top-5 left-5 w-10 h-10 rounded-full bg-black/30 justify-center items-center"
            style={{ zIndex: 20 }}
            onPress={() => navigation?.goBack()}
          >
            <Icon name="arrow-back" size={24} color="white" />
          </TouchableOpacity>


          {/* Watch Now Button - Centered */}
          <View className="absolute bottom-8 left-0 right-0 items-center">
            <TouchableOpacity className="bg-white px-8 py-3 rounded-full">
              <Text className="text-black text-lg font-semibold">
                Watch Now
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Content Section */}
        <View className="px-5 mt-10">
          {/* Title and Metadata */}
          <View className="mb-6">
            <View className="flex-row justify-between items-start mb-2">
              <Text className="text-white text-2xl font-bold flex-1">
                {videoData.title}
              </Text>
              {/* Share Button */}
              <TouchableOpacity className="w-10 h-10 rounded-full bg-gray-800 justify-center items-center ml-4">
                <Icon name="share" size={24} color="white" />
              </TouchableOpacity>
            </View>
            <Text className="text-white text-sm mb-4">
              {videoData.year || new Date().getFullYear()} • {videoData.duration || 'N/A'} • {videoData.quality || '4K UHD'}
            </Text>
            
            {/* Star Rating */}
            <View className="flex-row items-center">
              {renderStars(videoData.rating || 5)}
            </View>
          </View>

          {/* Overview Section */}
          <View className="mb-8">
            <Text className="text-white text-xl font-bold mb-4">Overview</Text>
            <Text className="text-gray-300 text-base leading-6">
              {videoData.overview || 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.'}
            </Text>
          </View>

          {/* Cast Section */}
          <View className="mb-8">
            <Text className="text-white text-xl font-bold mb-4">Cast</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-row">
              {videoData.cast && videoData.cast.length > 0 ? (
                videoData.cast.map((member, index) => renderCastMember(member, index))
              ) : (
                // Default cast members if no data
                <>
                  {renderCastMember({ name: 'Tommy Rosangliana', role: 'Actor', image: 'https://via.placeholder.com/64x64/89D84F/white?text=TR' }, 0)}
                  {renderCastMember({ name: 'Rynzuala', role: 'Actor', image: 'https://via.placeholder.com/64x64/89D84F/white?text=R' }, 1)}
                  {renderCastMember({ name: 'Rosy', role: 'Actor', image: 'https://via.placeholder.com/64x64/89D84F/white?text=RO' }, 2)}
                  {renderCastMember({ name: 'Gilbert Colney', role: 'Actor', image: 'https://via.placeholder.com/64x64/89D84F/white?text=GC' }, 3)}
                  {renderCastMember({ name: 'Esther Hadashi', role: 'Actor', image: 'https://via.placeholder.com/64x64/89D84F/white?text=EH' }, 4)}
                </>
              )}
            </ScrollView>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default VideoDetailPage;
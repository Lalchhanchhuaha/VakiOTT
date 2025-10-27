import React, { useState, useEffect } from 'react'
import { View, Text, ScrollView, Image, TouchableOpacity, ActivityIndicator } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import Header from '../../../components/Header'
import Carousel from '../../../components/Carousel'
import FirestoreService, { ContentItem } from '../../services/FirestoreService'

interface LandingPageProps {
  navigation?: any;
}

const LandingPage = ({ navigation }: LandingPageProps) => {
  const [activeTab, setActiveTab] = useState('Home')
  const [movies, setMovies] = useState<ContentItem[]>([])
  const [series, setSeries] = useState<ContentItem[]>([])
  const [shortFilms, setShortFilms] = useState<ContentItem[]>([])
  const [documentary, setDocumentary] = useState<ContentItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)


  const fetchAllContent = async () => {
    try {
      setLoading(true)
      setError(null)

      // Fetch all content types in parallel
      const [moviesData, seriesData, shortFilmsData, documentaryData] = await Promise.all([
        FirestoreService.getMovies(10),
        FirestoreService.getSeries(10),
        FirestoreService.getShortFilms(10),
        FirestoreService.getDocumentary(10)
      ])


      setMovies(moviesData)
      setSeries(seriesData)
      setShortFilms(shortFilmsData)
      setDocumentary(documentaryData)
    } catch (err) {
      console.error('Error fetching content:', err)
      setError('Failed to load content. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchAllContent()
  }, [])

  const renderContentSection = (title: string, data: ContentItem[], type: string) => {
    return (
      <View className="px-4 py-6">
        <Text className="text-[#89D84F] text-xl font-bold mb-4">
          {title}
        </Text>
        {data.length === 0 ? (
          <View className="items-center py-8 bg-gray-100 rounded-lg mx-2">
            <Text className="text-gray-600 text-center text-lg font-medium">
              📺 No {title.toLowerCase()} available
            </Text>
            <Text className="text-gray-500 text-sm text-center mt-2">
              Add content to your Firestore collection: {type}
            </Text>
            <Text className="text-gray-400 text-xs text-center mt-1">
              This section will populate when you add data
            </Text>
          </View>
        ) : (
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {data.map((item, index) => (
              <TouchableOpacity 
                key={item.id} 
                className={`${index === 0 ? 'ml-0' : 'ml-3'}`}
                onPress={() => {
                  if (navigation) {
                    navigation.navigate('VideoDetail', {
                      videoId: item.id,
                      contentType: type,
                    });
                  }
                }}
              >
                <Image
                  source={{ uri: item.image || item.poster }}
                  className="w-32 h-48 rounded-lg"
                  resizeMode="cover"
                />
                <Text className="text-white text-xs mt-2 text-center w-32" numberOfLines={2}>
                  {item.title}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        )}
      </View>
    )
  }

  if (loading) {
    return (
      <View className="flex-1 bg-[#0A0A0A]">
        <Header activeTab={activeTab} onTabPress={setActiveTab} />
        <View className="flex-1 justify-center items-center">
          <ActivityIndicator size="large" color="#89D84F" />
          <Text className="text-white mt-4 text-lg">Loading content...</Text>
        </View>
      </View>
    )
  }

  if (error) {
    return (
      <View className="flex-1 bg-[#0A0A0A]">
        <Header activeTab={activeTab} onTabPress={setActiveTab} />
        <View className="flex-1 justify-center items-center px-6">
          <Text className="text-red-400 text-center text-lg mb-4">{error}</Text>
          <TouchableOpacity 
            className="bg-[#89D84F] px-6 py-3 rounded-lg"
            onPress={fetchAllContent}
          >
            <Text className="text-black font-semibold">Retry</Text>
          </TouchableOpacity>
        </View>
      </View>
    )
  }

  // Check if all content is empty
  const totalContent = movies.length + series.length + shortFilms.length + documentary.length
  if (!loading && totalContent === 0) {
    return (
      <View className="flex-1 bg-[#0A0A0A]">
        <Header activeTab={activeTab} onTabPress={setActiveTab} />
        <View className="flex-1 justify-center items-center px-6">
          <Text className="text-6xl mb-4">🎬</Text>
          <Text className="text-white text-center text-xl font-bold mb-2">
            Welcome to VakiApp!
          </Text>
          <Text className="text-gray-400 text-center text-base mb-6">
            No content available yet. Add movies, series, short films, and documentaries to your Firestore collections to get started.
          </Text>
          <View className="bg-gray-800 p-4 rounded-lg w-full">
            <Text className="text-gray-300 text-sm mb-2">Required Firestore Collections:</Text>
            <Text className="text-gray-400 text-xs">• movies</Text>
            <Text className="text-gray-400 text-xs">• series</Text>
            <Text className="text-gray-400 text-xs">• short_film</Text>
            <Text className="text-gray-400 text-xs">• documentary</Text>
          </View>
        </View>
      </View>
    )
  }


  return (
    <View className="flex-1 bg-[#0A0A0A]">
      {/* Header */}
      <Header activeTab={activeTab} onTabPress={setActiveTab} />

      <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: 0 }}>
        {/* Trending Section */}
        <Carousel navigation={navigation}/>

        {/* Movies Section */}
        {renderContentSection('Movies', movies, 'movies')}

        {/* Series Section */}
        {renderContentSection('Series', series, 'series')}

        {/* Short Films Section */}
        {renderContentSection('Short Films', shortFilms, 'short_film')}

        {/* Documentary Section */}
        {renderContentSection('Documentary', documentary, 'documentary')}
      </ScrollView>
    </View>
  )
}

export default LandingPage
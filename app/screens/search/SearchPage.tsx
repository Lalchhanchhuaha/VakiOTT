import React, { useState, useEffect } from 'react';
import { View, ScrollView, Text, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import BottomNav from '../../../components/BottomNav';
import SearchBar from './components/SearchBar';
import RecentSearches from './components/RecentSearches';
import ContentGrid from './components/ContentGrid';
import SearchResults from './components/SearchResults';
import FirestoreService from '../../services/FirestoreService';

interface SearchPageProps {
  navigation?: any;
}

const SearchPage = ({ navigation }: SearchPageProps) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [recentSearches, setRecentSearches] = useState<any[]>([]);
  const [filteredContent, setFilteredContent] = useState<any[]>([]);
  const [allContent, setAllContent] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Load all content from Firebase
  useEffect(() => {
    const loadAllContent = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Fetch content from all collections
        const [movies, series, shortFilms, documentaries] = await Promise.all([
          FirestoreService.getMovies(20),
          FirestoreService.getSeries(20),
          FirestoreService.getShortFilms(20),
          FirestoreService.getDocumentary(20)
        ]);

        // Combine all content with type information and filter out invalid items
        const combinedContent = [
          ...movies.filter(item => item && item.title && item.image).map((item: any) => ({ ...item, type: 'movie' })),
          ...series.filter(item => item && item.title && item.image).map((item: any) => ({ ...item, type: 'series' })),
          ...shortFilms.filter(item => item && item.title && item.image).map((item: any) => ({ ...item, type: 'short_film' })),
          ...documentaries.filter(item => item && item.title && item.image).map((item: any) => ({ ...item, type: 'documentary' }))
        ];

        setAllContent(combinedContent);
        
        // Set recent searches from the first few valid items
        setRecentSearches(combinedContent.slice(0, 3));
        
        // Log for debugging
        console.log('Loaded content:', {
          movies: movies.length,
          series: series.length,
          shortFilms: shortFilms.length,
          documentaries: documentaries.length,
          combined: combinedContent.length
        });
        
      } catch (err) {
        console.error('Error loading content:', err);
        setError('Failed to load content. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    loadAllContent();
  }, []);

  // Search content using Firebase
  useEffect(() => {
    const searchContent = async () => {
      if (searchQuery.trim() === '') {
        setFilteredContent([]);
        setIsSearching(false);
        return;
      }

      try {
        setIsSearching(true);
        const searchResults = await FirestoreService.searchContent(searchQuery, 20);
        setFilteredContent(searchResults);
      } catch (err) {
        console.error('Error searching content:', err);
        setError('Search failed. Please try again.');
        setFilteredContent([]);
      }
    };

    // Debounce search to avoid too many requests
    const timeoutId = setTimeout(searchContent, 300);
    return () => clearTimeout(timeoutId);
  }, [searchQuery]);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const handleRecentSearch = (item: any) => {
    if (navigation) {
      navigation.navigate('VideoDetail', {
        videoId: item.id,
      });
    }
  };

  const handleContentPress = (item: any) => {
    if (navigation) {
      navigation.navigate('VideoDetail', {
        videoId: item.id,
      });
    }
  };

  return (
    <View className="flex-1 bg-black">
      <SafeAreaView className="flex-1">
        <SearchBar 
          searchQuery={searchQuery} 
          onSearchChange={handleSearch} 
        />

        <ScrollView className="flex-1 px-4">
          {loading ? (
            <View className="flex-1 justify-center items-center py-20">
              <ActivityIndicator size="large" color="#fff" />
              <Text className="text-white text-lg mt-4">Loading content...</Text>
            </View>
          ) : error ? (
            <View className="flex-1 justify-center items-center py-20">
              <Text className="text-red-500 text-lg text-center">{error}</Text>
            </View>
          ) : !isSearching ? (
            allContent.length > 0 ? (
              <>
                <RecentSearches 
                  recentSearches={recentSearches} 
                  onItemPress={handleRecentSearch} 
                />
                <ContentGrid 
                  allContent={allContent} 
                  onItemPress={handleContentPress} 
                />
              </>
            ) : (
              <View className="flex-1 justify-center items-center py-20">
                <Text className="text-gray-400 text-lg text-center">No content available</Text>
                <Text className="text-gray-500 text-sm mt-2 text-center">
                  Please check your internet connection and try again
                </Text>
              </View>
            )
          ) : (
            <SearchResults 
              filteredContent={filteredContent} 
              searchQuery={searchQuery} 
              onItemPress={handleContentPress} 
            />
          )}
        </ScrollView>
      </SafeAreaView>
      <BottomNav activeTab="Search" />
    </View>
  );
};

export default SearchPage;
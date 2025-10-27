import React from 'react';
import { View, TextInput, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

interface SearchBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

const SearchBar = ({ searchQuery, onSearchChange }: SearchBarProps) => {
  return (
    <View className="px-4 py-3">
      <View className="flex-row items-center">
        <View className="flex-1 flex-row items-center bg-white rounded-full px-3 py-2">
          <Icon name="search" size={20} color="#666" />
          <TextInput
            className="flex-1 text-black text-base ml-2"
            placeholder="Search for movies"
            placeholderTextColor="#666"
            value={searchQuery}
            onChangeText={onSearchChange}
            autoFocus={true}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => onSearchChange('')}>
              <Icon name="close" size={20} color="#666" />
            </TouchableOpacity>
          )}
        </View>
      </View>
    </View>
  );
};

export default SearchBar;

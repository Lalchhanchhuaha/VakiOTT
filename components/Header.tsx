import React from 'react'
import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

interface HeaderProps {
  activeTab: string
  onTabPress: (tab: string) => void
}

const Header: React.FC<HeaderProps> = ({ activeTab, onTabPress }) => {
  const insets = useSafeAreaInsets()
  const tabs = ['Home', 'Movies', 'Series', 'Short Film', 'Documen']

  return (
    <View 
      className="bg-[#0A0A0A] px-4 py-3"
      style={{ paddingTop: Math.max(insets.top, 12) }}
    >
      <View className="flex-row items-center mb-3">
        <Image
          source={require("../assets/images/logo.png")}
          className="w-8 h-8 rounded-full"
          resizeMode="cover"
        />
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {tabs.map((tab) => (
          <TouchableOpacity
            key={tab}
            onPress={() => onTabPress(tab)}
            className="mr-4"
          >
            <View className={`px-4 py-2 rounded-lg ${
              activeTab === tab ? 'bg-[#89D84F]' : 'bg-transparent'
            }`}>
              <Text className={`text-sm ${
                activeTab === tab ? 'text-white font-semibold' : 'text-gray-300'
              }`}>
                {tab}
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  )
}

export default Header

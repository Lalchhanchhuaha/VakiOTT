import React from 'react'
import { View, Text, TouchableOpacity } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context'
import Icon from 'react-native-vector-icons/MaterialIcons'

interface BottomNavProps {
  activeTab?: string
}

const BottomNav: React.FC<BottomNavProps> = ({ activeTab = 'Home' }) => {
  const navigation = useNavigation()
  const insets = useSafeAreaInsets()

  const tabs = [
    { id: 'Home', label: 'Home', icon: 'home' },
    { id: 'Reels', label: 'Reels', icon: 'movie' },
    { id: 'Search', label: 'Search', icon: 'search' },
    { id: 'Menu', label: 'Menu', icon: 'menu' }
  ]

  const handleTabPress = (tabId: string) => {
    if (tabId !== activeTab) {
      // @ts-ignore - Navigation type issue
      navigation.navigate(tabId as any)
    }
  }

  return (
    <View 
      style={{
        backgroundColor: '#0A0A0A',
        paddingHorizontal: 16,
        paddingVertical: 8,
        paddingBottom: Math.max(insets.bottom, 8),
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        minHeight: 60,
        borderTopWidth: 1,
        borderTopColor: '#1F1F1F',
        elevation: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        zIndex: 1000,
      }}
    >
        {tabs.map((tab) => (
          <TouchableOpacity
            key={tab.id}
            onPress={() => handleTabPress(tab.id)}
            style={{ alignItems: 'center' }}
          >
            <Icon 
              name={tab.icon} 
              size={24} 
              color={activeTab === tab.id ? '#89D84F' : '#9CA3AF'} 
              style={{ marginBottom: 4 }}
            />
            <Text style={{
              fontSize: 12,
              color: activeTab === tab.id ? '#89D84F' : '#9CA3AF'
            }}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
    </View>
  )
}

export default BottomNav

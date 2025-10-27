import { Image, View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'
import Icon from 'react-native-vector-icons/MaterialIcons'
import BottomNav from '../../../components/BottomNav'
import { useNavigation } from '@react-navigation/native'
import type { NavigationProp } from '@react-navigation/native'

const MenuPage = () => {
  const navigation = useNavigation<NavigationProp<any>>()
  return (
    <SafeAreaProvider>
        <SafeAreaView className="flex-1 bg-[#0A0A0A]">
            <View className="items-center pt-8">
                <View className="h-40 w-40 bg-gray-500 rounded-full items-center justify-center">
                    <Image
                        style={{
                            height: '100%',
                            width: '100%',
                            borderRadius: 100,
                        }}
                        source={require('../../../assets/images/logo.png')}
                        resizeMode="cover"
                    />
                </View>
                <Text className="text-white text-2xl font-bold mt-4">Vaki OTT App</Text>
            </View>
            <View className="flex-1 mt-6">
                <TouchableOpacity className="flex-row items-center mx-5 mt-5" onPress={() => navigation.navigate('Saved')}>
                    <Icon name="bookmark" size={24} color="white" />
                    <Text className="text-white text-xl ml-4 font-medium">Saved</Text>
                </TouchableOpacity>
                <TouchableOpacity className="flex-row items-center mx-5 mt-5" onPress={() => navigation.navigate('ProfileSetting')}>
                    <Icon name="person" size={24} color="white" />
                    <Text className="text-white text-xl ml-4 font-medium">Profile Setting</Text>
                </TouchableOpacity>
                <TouchableOpacity className="flex-row items-center mx-5 mt-5" onPress={() => navigation.navigate('Subscription')}>
                    <Icon name="card-membership" size={24} color="white" />
                    <Text className="text-white text-xl ml-4 font-medium">Subscription</Text>
                </TouchableOpacity>
                <TouchableOpacity className="flex-row items-center mx-5 mt-5" onPress={() => navigation.navigate('TermsAndConditions')}>
                    <Icon name="description" size={24} color="white" />
                    <Text className="text-white text-xl ml-4 font-medium">Terms and Conditions</Text>
                </TouchableOpacity>
                <TouchableOpacity className="flex-row items-center mx-5 mt-5" onPress={() => navigation.navigate('PrivacyPolicy')}>
                    <Icon name="privacy-tip" size={24} color="white" />
                    <Text className="text-white text-xl ml-4 font-medium">Privacy Policy</Text>
                </TouchableOpacity>
                <TouchableOpacity className="flex-row items-center mx-5 mt-5" onPress={() => navigation.navigate('RefundPolicy')}>
                    <Icon name="money-off" size={24} color="white" />
                    <Text className="text-white text-xl ml-4 font-medium">Refund Policy</Text>
                </TouchableOpacity>
                <TouchableOpacity className="flex-row items-center mx-5 mt-5" onPress={() => navigation.navigate('FAQ')}>
                    <Icon name="help" size={24} color="white" />
                    <Text className="text-white text-xl ml-4 font-medium">FAQ!</Text>
                </TouchableOpacity>
                <TouchableOpacity className="flex-row items-center mx-5 mt-5" onPress={() => navigation.navigate('AboutUs')}>
                    <Icon name="info" size={24} color="white" />
                    <Text className="text-white text-xl ml-4 font-medium">About Us</Text>
                </TouchableOpacity>
                <TouchableOpacity className="flex-row items-center mx-5 mt-5" onPress={() => navigation.navigate('ContactUs')}>
                    <Icon name="contact-support" size={24} color="white" />
                    <Text className="text-white text-xl ml-4 font-medium">Contact Us</Text>
                </TouchableOpacity>
                <TouchableOpacity className="flex-row items-center mx-5 mt-5" onPress={() => navigation.navigate('Logout')}>
                    <Icon name="logout" size={24} color="white" />
                    <Text className="text-white text-xl ml-4 font-medium">Logout</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
            <View>
                <BottomNav activeTab="Menu" />
            </View>
    </SafeAreaProvider>
  )
}

export default MenuPage
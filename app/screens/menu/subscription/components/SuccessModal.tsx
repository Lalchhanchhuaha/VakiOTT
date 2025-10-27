import React from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import LottieView from 'lottie-react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

interface SuccessModalProps {
  visible: boolean;
  onClose: () => void;
  title?: string;
  message?: string;
}

const SuccessModal: React.FC<SuccessModalProps> = ({
  visible,
  onClose,
  title = "Subscription Activated!",
  message = "Your subscription has been activated successfully. Enjoy unlimited access to premium content."
}) => {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View className="flex-1 justify-center items-center bg-black/50">
        <View 
          className="bg-white rounded-3xl p-8 mx-6"
          style={{
            width: screenWidth - 48,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 10 },
            shadowOpacity: 0.25,
            shadowRadius: 20,
            elevation: 20
          }}
        >
          {/* Close Button */}
          <TouchableOpacity
            onPress={onClose}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-gray-100 items-center justify-center"
          >
            <Icon name="close" size={20} color="#666" />
          </TouchableOpacity>

          {/* Lottie Animation */}
          <View className="items-center mb-6">
            <LottieView
              source={require('../../../../../assets/lottie/Success.json')}
              autoPlay
              loop={false}
              style={{
                width: 120,
                height: 120,
              }}
            />
          </View>

          {/* Success Content */}
          <View className="items-center mb-8">
            <Text className="text-2xl font-bold text-gray-800 mb-3 text-center">
              {title}
            </Text>
            <Text className="text-gray-600 text-center leading-6">
              {message}
            </Text>
          </View>

          {/* Features Preview */}
          <View className="bg-green-50 rounded-2xl p-4 mb-6">
            <Text className="text-green-800 font-semibold text-center mb-3">
              🎉 What's Next?
            </Text>
            <View className="space-y-2">
              <View className="flex-row items-center">
                <Icon name="check-circle" size={16} color="#10B981" />
                <Text className="text-green-700 text-sm ml-2">Access to all premium content</Text>
              </View>
              <View className="flex-row items-center">
                <Icon name="check-circle" size={16} color="#10B981" />
                <Text className="text-green-700 text-sm ml-2">4K Ultra HD streaming</Text>
              </View>
              <View className="flex-row items-center">
                <Icon name="check-circle" size={16} color="#10B981" />
                <Text className="text-green-700 text-sm ml-2">Download for offline viewing</Text>
              </View>
            </View>
          </View>

          {/* Action Buttons */}
          <View className="space-y-3">
            <TouchableOpacity
              onPress={onClose}
              className="bg-green-500 py-4 rounded-2xl"
              style={{
                shadowColor: '#10B981',
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.3,
                shadowRadius: 8,
                elevation: 8
              }}
            >
              <Text className="text-white text-center font-bold text-lg">
                Start Watching Now
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              onPress={onClose}
              className="py-3"
            >
              <Text className="text-gray-500 text-center font-medium">
                Maybe Later
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default SuccessModal;

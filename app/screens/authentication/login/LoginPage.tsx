import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StatusBar,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialIcons';
import AuthInput from '../components/AuthInput';
import AuthButton from '../components/AuthButton';
import { useAuth } from '../../../contexts/AuthContext';

const LoginPage = ({ navigation }: any) => {
  const { login } = useAuth();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};

    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async () => {
    if (!validateForm()) return;

    setLoading(true);
    setErrors({}); // Clear previous errors
    
    try {
      await login(formData.email, formData.password);
      // Navigation will be handled automatically by the auth state listener
      navigation.navigate('MainLayout');
    } catch (error: any) {
      console.error('Login error:', error);
      setErrors({ general: error.message });
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" backgroundColor="#0A0A0A" />
      <SafeAreaView className="flex-1 bg-[#0A0A0A]">
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          className="flex-1"
        >
          <ScrollView
            className="flex-1 px-6"
            contentContainerStyle={{ flexGrow: 1 }}
            showsVerticalScrollIndicator={false}
          >
            {/* Header */}
            <View className="items-center mt-8 mb-8">
              <View className="w-20 h-20 bg-[#89D84F] rounded-full items-center justify-center mb-4">
                <Icon name="movie" size={40} color="#000" />
              </View>
              <Text className="text-white text-2xl font-bold mb-2">Welcome Back</Text>
              <Text className="text-gray-400 text-center">
                Sign in to continue your entertainment journey
              </Text>
            </View>

            {/* Login Form */}
            <View className="flex-1 justify-center">
              <AuthInput
                label="Email Address"
                value={formData.email}
                onChangeText={(text) => handleInputChange('email', text)}
                placeholder="Enter your email"
                keyboardType="email-address"
                error={errors.email}
                icon="email"
              />

              <AuthInput
                label="Password"
                value={formData.password}
                onChangeText={(text) => handleInputChange('password', text)}
                placeholder="Enter your password"
                secureTextEntry={!showPassword}
                error={errors.password}
                icon="lock"
                showPasswordToggle
                onTogglePassword={() => setShowPassword(!showPassword)}
              />

              {/* Forgot Password */}
              <TouchableOpacity className="self-end mb-6">
                <Text className="text-[#89D84F] text-sm font-medium">
                  Forgot Password?
                </Text>
              </TouchableOpacity>

              {/* General Error Message */}
              {errors.general && (
                <View className="bg-red-500/10 border border-red-500/20 rounded-lg p-3 mb-4">
                  <Text className="text-red-400 text-sm text-center">{errors.general}</Text>
                </View>
              )}

              {/* Login Button */}
              <AuthButton
                title="Sign In"
                onPress={handleLogin}
                loading={loading}
                disabled={loading}
              />

              {/* Divider */}
              <View className="flex-row items-center my-6">
                <View className="flex-1 h-px bg-gray-700" />
                <Text className="text-gray-400 mx-4">or</Text>
                <View className="flex-1 h-px bg-gray-700" />
              </View>

              {/* Social Login */}
              <View className="space-y-3">
                <TouchableOpacity className="bg-white rounded-lg py-3 px-6 flex-row items-center justify-center">
                  <Icon name="google" size={20} color="#DB4437" />
                  <Text className="text-gray-800 font-semibold ml-3">
                    Continue with Google
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity className="bg-[#1877F2] rounded-lg py-3 px-6 flex-row items-center justify-center">
                  <Icon name="facebook" size={20} color="#fff" />
                  <Text className="text-white font-semibold ml-3">
                    Continue with Facebook
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Sign Up Link */}
            <View className="flex-row justify-center items-center py-6">
              <Text className="text-gray-400">Don't have an account? </Text>
              <TouchableOpacity onPress={() => navigation.navigate('Signup')}>
                <Text className="text-[#89D84F] font-semibold">Sign Up</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

export default LoginPage;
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

const SignupPage = ({ navigation }: any) => {
  const { signup } = useAuth();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [agreeToTerms, setAgreeToTerms] = useState(false);

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    } else if (formData.fullName.trim().length < 2) {
      newErrors.fullName = 'Full name must be at least 2 characters';
    }

    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(formData.password)) {
      newErrors.password = 'Password must contain uppercase, lowercase, and number';
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    if (!agreeToTerms) {
      newErrors.terms = 'You must agree to the terms and conditions';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSignup = async () => {
    if (!validateForm()) return;

    setLoading(true);
    setErrors({}); // Clear previous errors
    
    try {
      await signup(formData.email, formData.password, formData.fullName);
      // Navigation will be handled automatically by the auth state listener
      navigation.navigate('MainLayout');
    } catch (error: any) {
      console.error('Signup error:', error);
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
            <View className="items-center mt-6 mb-6">
              <View className="w-20 h-20 bg-[#89D84F] rounded-full items-center justify-center mb-4">
                <Icon name="person-add" size={40} color="#000" />
              </View>
              <Text className="text-white text-2xl font-bold mb-2">Create Account</Text>
              <Text className="text-gray-400 text-center">
                Join us and start your entertainment journey
              </Text>
            </View>

            {/* Signup Form */}
            <View className="flex-1">
              <AuthInput
                label="Full Name"
                value={formData.fullName}
                onChangeText={(text) => handleInputChange('fullName', text)}
                placeholder="Enter your full name"
                error={errors.fullName}
                icon="person"
              />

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
                placeholder="Create a password"
                secureTextEntry={!showPassword}
                error={errors.password}
                icon="lock"
                showPasswordToggle
                onTogglePassword={() => setShowPassword(!showPassword)}
              />

              <AuthInput
                label="Confirm Password"
                value={formData.confirmPassword}
                onChangeText={(text) => handleInputChange('confirmPassword', text)}
                placeholder="Confirm your password"
                secureTextEntry={!showConfirmPassword}
                error={errors.confirmPassword}
                icon="lock"
                showPasswordToggle
                onTogglePassword={() => setShowConfirmPassword(!showConfirmPassword)}
              />

              {/* Terms and Conditions */}
              <View className="mb-6">
                <TouchableOpacity
                  className="flex-row items-start"
                  onPress={() => setAgreeToTerms(!agreeToTerms)}
                >
                  <View className={`w-5 h-5 rounded border-2 mr-3 mt-0.5 items-center justify-center ${
                    agreeToTerms ? 'bg-[#89D84F] border-[#89D84F]' : 'border-gray-600'
                  }`}>
                    {agreeToTerms && (
                      <Icon name="check" size={14} color="#000" />
                    )}
                  </View>
                  <View className="flex-1">
                    <Text className="text-gray-400 text-sm leading-5">
                      I agree to the{' '}
                      <Text className="text-[#89D84F] font-medium">Terms of Service</Text>
                      {' '}and{' '}
                      <Text className="text-[#89D84F] font-medium">Privacy Policy</Text>
                    </Text>
                    {errors.terms && (
                      <Text className="text-red-500 text-xs mt-1">{errors.terms}</Text>
                    )}
                  </View>
                </TouchableOpacity>
              </View>

              {/* General Error Message */}
              {errors.general && (
                <View className="bg-red-500/10 border border-red-500/20 rounded-lg p-3 mb-4">
                  <Text className="text-red-400 text-sm text-center">{errors.general}</Text>
                </View>
              )}

              {/* Signup Button */}
              <AuthButton
                title="Create Account"
                onPress={handleSignup}
                loading={loading}
                disabled={loading}
              />

              {/* Divider */}
              <View className="flex-row items-center my-6">
                <View className="flex-1 h-px bg-gray-700" />
                <Text className="text-gray-400 mx-4">or</Text>
                <View className="flex-1 h-px bg-gray-700" />
              </View>

              {/* Social Signup */}
              <View className="space-y-3 mb-6">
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

            {/* Login Link */}
            <View className="flex-row justify-center items-center py-4">
              <Text className="text-gray-400">Already have an account? </Text>
              <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                <Text className="text-[#89D84F] font-semibold">Sign In</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

export default SignupPage;
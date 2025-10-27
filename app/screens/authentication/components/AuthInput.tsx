import React from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

interface AuthInputProps {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  secureTextEntry?: boolean;
  keyboardType?: 'default' | 'email-address' | 'numeric' | 'phone-pad';
  error?: string;
  icon?: string;
  showPasswordToggle?: boolean;
  onTogglePassword?: () => void;
}

const AuthInput: React.FC<AuthInputProps> = ({
  label,
  value,
  onChangeText,
  placeholder,
  secureTextEntry = false,
  keyboardType = 'default',
  error,
  icon,
  showPasswordToggle = false,
  onTogglePassword,
}) => {
  return (
    <View className="mb-4">
      <Text className="text-white text-sm font-medium mb-2">{label}</Text>
      <View className="relative">
        {icon && (
          <View className="absolute left-3 top-1/2 transform -translate-y-1/2 z-10">
            <Icon name={icon} size={20} color="#9CA3AF" />
          </View>
        )}
        <TextInput
          className={`bg-gray-800 border rounded-lg px-4 py-3 text-white text-base ${
            icon ? 'pl-12' : 'pl-4'
          } ${showPasswordToggle ? 'pr-12' : 'pr-4'} ${
            error ? 'border-red-500' : 'border-gray-600'
          } focus:border-[#89D84F]`}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor="#9CA3AF"
          secureTextEntry={secureTextEntry}
          keyboardType={keyboardType}
          autoCapitalize="none"
          autoCorrect={false}
        />
        {showPasswordToggle && (
          <TouchableOpacity
            className="absolute right-3 top-1/2 transform -translate-y-1/2"
            onPress={onTogglePassword}
          >
            <Icon
              name={secureTextEntry ? 'visibility-off' : 'visibility'}
              size={20}
              color="#9CA3AF"
            />
          </TouchableOpacity>
        )}
      </View>
      {error && (
        <Text className="text-red-500 text-xs mt-1 ml-1">{error}</Text>
      )}
    </View>
  );
};

export default AuthInput;

import React from 'react';
import { TouchableOpacity, Text, ActivityIndicator } from 'react-native';

interface AuthButtonProps {
  title: string;
  onPress: () => void;
  loading?: boolean;
  disabled?: boolean;
  variant?: 'primary' | 'secondary' | 'outline';
  fullWidth?: boolean;
}

const AuthButton: React.FC<AuthButtonProps> = ({
  title,
  onPress,
  loading = false,
  disabled = false,
  variant = 'primary',
  fullWidth = true,
}) => {
  const getButtonStyle = () => {
    const baseStyle = 'rounded-lg py-3 px-6 flex-row items-center justify-center';
    const widthStyle = fullWidth ? 'w-full' : '';
    
    switch (variant) {
      case 'primary':
        return `${baseStyle} ${widthStyle} bg-[#89D84F] ${
          disabled || loading ? 'opacity-50' : ''
        }`;
      case 'secondary':
        return `${baseStyle} ${widthStyle} bg-gray-700 ${
          disabled || loading ? 'opacity-50' : ''
        }`;
      case 'outline':
        return `${baseStyle} ${widthStyle} border-2 border-[#89D84F] ${
          disabled || loading ? 'opacity-50' : ''
        }`;
      default:
        return `${baseStyle} ${widthStyle} bg-[#89D84F]`;
    }
  };

  const getTextStyle = () => {
    const baseStyle = 'text-base font-semibold';
    
    switch (variant) {
      case 'primary':
        return `${baseStyle} text-black`;
      case 'secondary':
        return `${baseStyle} text-white`;
      case 'outline':
        return `${baseStyle} text-[#89D84F]`;
      default:
        return `${baseStyle} text-black`;
    }
  };

  return (
    <TouchableOpacity
      className={getButtonStyle()}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
    >
      {loading && (
        <ActivityIndicator
          size="small"
          color={variant === 'outline' ? '#89D84F' : '#000'}
          className="mr-2"
        />
      )}
      <Text className={getTextStyle()}>{title}</Text>
    </TouchableOpacity>
  );
};

export default AuthButton;

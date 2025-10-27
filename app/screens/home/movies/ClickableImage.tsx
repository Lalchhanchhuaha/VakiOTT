import React from 'react';
import { TouchableOpacity, Image, ImageSourcePropType, StyleProp, ImageStyle } from 'react-native';

interface ClickableImageProps {
  source: ImageSourcePropType;
  style?: StyleProp<ImageStyle>;
  onPress: () => void;
  videoId?: number;
  videoData?: any;
}

const ClickableImage: React.FC<ClickableImageProps> = ({
  source,
  style,
  onPress,
  videoId,
  videoData
}) => {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
      <Image source={source} style={style} />
    </TouchableOpacity>
  );
};

export default ClickableImage;

import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Reel } from './types';

interface VideoInfoProps {
  reel: Reel;
}

const VideoInfo: React.FC<VideoInfoProps> = ({ reel }) => {
  return (
    <View
      style={{
        position: 'absolute',
        bottom: 120,
        left: 15,
        right: 80,
        zIndex: 10,
      }}
    >
      {/* Title */}
      <Text 
        style={{ 
          color: 'white', 
          fontSize: 16, 
          fontWeight: 'bold', 
          marginBottom: 8,
          textShadowColor: 'rgba(0, 0, 0, 0.8)',
          textShadowOffset: { width: 0, height: 1 },
          textShadowRadius: 2,
        }}
      >
        {reel.title}
      </Text>

      {/* Description */}
      {reel.description && (
        <Text 
          style={{ 
            color: 'white', 
            fontSize: 14, 
            marginBottom: 8, 
            lineHeight: 20,
            textShadowColor: 'rgba(0, 0, 0, 0.8)',
            textShadowOffset: { width: 0, height: 1 },
            textShadowRadius: 2,
          }}
        >
          {reel.description}
        </Text>
      )}

      {/* Hashtags */}
      {reel.hashtags && reel.hashtags.length > 0 && (
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginTop: 8 }}>
          {reel.hashtags.map((hashtag, index) => (
            <TouchableOpacity 
              key={index} 
              style={{ 
                marginRight: 8, 
                marginBottom: 4,
                backgroundColor: 'rgba(0, 0, 0, 0.3)',
                paddingHorizontal: 8,
                paddingVertical: 4,
                borderRadius: 12,
              }}
            >
              <Text 
                style={{ 
                  color: '#00ff88', 
                  fontSize: 12, 
                  fontWeight: 'bold',
                }}
              >
                {hashtag}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );
};

export default VideoInfo;

import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { Reel } from './types';

interface VideoActionsProps {
  reel: Reel;
  index: number;
  likedVideos: { [key: number]: boolean };
  savedVideos: { [key: number]: boolean };
  comments: { [key: string]: any[] };
  onLike: (videoIndex: number) => void;
  onComment: () => void;
  onSave: (videoIndex: number) => void;
  onShare: (videoIndex: number) => void;
  formatNumber: (num: number) => string;
}

const VideoActions: React.FC<VideoActionsProps> = ({
  reel,
  index,
  likedVideos,
  savedVideos,
  comments,
  onLike,
  onComment,
  onSave,
  onShare,
  formatNumber
}) => {
  const isLiked = likedVideos[index] || reel.isLiked;
  const isSaved = savedVideos[index] || reel.isSaved;
  const commentCount = comments[reel.id]?.length || reel.comments;

  return (
    <View
      style={{
        position: 'absolute',
        right: 15,
        bottom: 120,
        alignItems: 'center',
        zIndex: 10,
      }}
    >
      {/* View Count */}
      <TouchableOpacity
        style={{
          alignItems: 'center',
          marginBottom: 20,
        }}
        onPress={() => {
          console.log('View count pressed for video', index);
          // You can add analytics or other functionality here
        }}
      >
        <Icon name="visibility" size={24} color="white" />
        <Text style={{ 
          color: 'white', 
          fontSize: 12, 
          marginTop: 4, 
          fontWeight: 'bold' 
        }}>
          {formatNumber(reel.views)}
        </Text>
      </TouchableOpacity>

      {/* Like Button */}
      <TouchableOpacity
        style={{ 
          alignItems: 'center', 
          marginBottom: 20,
        }}
        onPress={() => onLike(index)}
      >
        <Icon 
          name={isLiked ? "favorite" : "favorite-border"} 
          size={24} 
          color={isLiked ? "#ff3040" : "white"} 
        />
        <Text style={{ 
          color: 'white', 
          fontSize: 12, 
          marginTop: 4, 
          fontWeight: 'bold' 
        }}>
          {formatNumber(reel.likes)}
        </Text>
      </TouchableOpacity>

      {/* Comment Button */}
      <TouchableOpacity
        style={{ 
          alignItems: 'center', 
          marginBottom: 20,
        }}
        onPress={onComment}
      >
        <Icon name="chat-bubble-outline" size={24} color="white" />
        <Text style={{ 
          color: 'white', 
          fontSize: 12, 
          marginTop: 4, 
          fontWeight: 'bold' 
        }}>
          {formatNumber(commentCount)}
        </Text>
      </TouchableOpacity>

      {/* Save Button */}
      <TouchableOpacity
        style={{ 
          alignItems: 'center', 
          marginBottom: 20,
        }}
        onPress={() => onSave(index)}
      >
        <Icon 
          name={isSaved ? "bookmark" : "bookmark-border"} 
          size={24} 
          color={isSaved ? "#ff3040" : "white"} 
        />
      </TouchableOpacity>

      {/* Share Button */}
      <TouchableOpacity
        style={{ 
          alignItems: 'center', 
          marginBottom: 20,
        }}
        onPress={() => onShare(index)}
      >
        <Icon name="share" size={24} color="white" />
        <Text style={{ 
          color: 'white', 
          fontSize: 12, 
          marginTop: 4, 
          fontWeight: 'bold' 
        }}>
          {formatNumber(reel.shares)}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default VideoActions;

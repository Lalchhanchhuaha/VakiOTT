import React from 'react';
import { View, Dimensions } from 'react-native';
import VideoPlayer from './VideoPlayer';
import VideoInfo from './VideoInfo';
import VideoActions from './VideoActions';
import { Reel } from './types';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

interface ReelItemProps {
  reel: Reel;
  index: number;
  currentIndex: number;
  videoStates: { [key: number]: boolean };
  isMuted: boolean;
  isPageFocused: boolean;
  likedVideos: { [key: number]: boolean };
  savedVideos: { [key: number]: boolean };
  comments: { [key: string]: any[] };
  onLike: (videoIndex: number) => void;
  onComment: () => void;
  onSave: (videoIndex: number) => void;
  onShare: (videoIndex: number) => void;
  formatNumber: (num: number) => string;
  height?: number;
}

const ReelItem: React.FC<ReelItemProps> = ({
  reel,
  index,
  currentIndex,
  videoStates,
  isMuted,
  isPageFocused,
  likedVideos,
  savedVideos,
  comments,
  onLike,
  onComment,
  onSave,
  onShare,
  formatNumber,
  height = screenHeight
}) => {
  return (
    <View
      style={{
        width: screenWidth,
        height: height,
        backgroundColor: '#000',
        justifyContent: 'center',
        alignItems: 'center',
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        margin: 0,
        padding: 0,
      }}
    >
      {/* Video Player */}
      <VideoPlayer
        reel={reel}
        index={index}
        currentIndex={currentIndex}
        videoStates={videoStates}
        isMuted={isMuted}
        isPageFocused={isPageFocused}
        height={height}
      />

      {/* Video Info */}
      <VideoInfo reel={reel} />

      {/* Video Actions */}
      <VideoActions
        reel={reel}
        index={index}
        likedVideos={likedVideos}
        savedVideos={savedVideos}
        comments={comments}
        onLike={onLike}
        onComment={onComment}
        onSave={onSave}
        onShare={onShare}
        formatNumber={formatNumber}
      />
    </View>
  );
};

export default ReelItem;

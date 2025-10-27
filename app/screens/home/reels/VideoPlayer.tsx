import React, { useState, useEffect } from 'react';
import { View, Text, Dimensions, TouchableOpacity } from 'react-native';
import Video from 'react-native-video';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { Reel } from './types';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

interface VideoPlayerProps {
  reel: Reel;
  index: number;
  currentIndex: number;
  videoStates: { [key: number]: boolean };
  isMuted: boolean;
  isPageFocused: boolean;
  height?: number;
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({
  reel,
  index,
  currentIndex,
  videoStates,
  isMuted,
  isPageFocused,
  height = screenHeight,
}) => {
  const [hasError, setHasError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const isCurrentVideo = index === currentIndex;
  const shouldPlay = isCurrentVideo && videoStates[index] !== false && isPageFocused;

  // Check if video URL is valid
  const isValidVideoUrl = (url: string) => {
    if (!url) return false;
    
    // Check for common video formats
    const videoExtensions = ['.mp4', '.mov', '.avi', '.webm', '.mkv', '.m4v'];
    const hasVideoExtension = videoExtensions.some(ext => url.toLowerCase().includes(ext));
    
    // Check for common video hosting platforms
    const videoPlatforms = ['youtube.com', 'youtu.be', 'vimeo.com', 'dailymotion.com'];
    const hasVideoPlatform = videoPlatforms.some(platform => url.includes(platform));
    
    return hasVideoExtension || hasVideoPlatform || url.startsWith('http');
  };

  // Reset error state when video changes
  useEffect(() => {
    setHasError(false);
    setIsLoading(true);
  }, [reel.videoUrl]);

  console.log(`🎬 VideoPlayer ${index}:`, {
    isCurrentVideo,
    shouldPlay,
    isMuted,
    isPageFocused,
    videoUrl: reel.videoUrl,
    hasError,
    isValidUrl: isValidVideoUrl(reel.videoUrl)
  });

  return (
    <View
      style={{
        width: screenWidth,
        height: height,
        backgroundColor: '#000000',
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        margin: 0,
        padding: 0,
      }}
    >
      {reel.videoUrl && isValidVideoUrl(reel.videoUrl) && !hasError ? (
        <Video
          source={{ uri: reel.videoUrl }}
          style={{
            width: '100%',
            height: '100%',
            margin: 0,
            padding: 0,
          }}
          resizeMode="contain"
          repeat={true}
          paused={!shouldPlay}
          muted={isMuted}
          volume={isMuted ? 0 : 1.0}
          playInBackground={false}
          playWhenInactive={false}
          ignoreSilentSwitch="ignore"
          bufferConfig={{
            minBufferMs: 5000,
            maxBufferMs: 15000,
            bufferForPlaybackMs: 1000,
            bufferForPlaybackAfterRebufferMs: 2000
          }}
          onBuffer={(data) => {
            console.log(`🎬 Video ${index} buffering:`, data);
          }}
          onLoad={(data) => {
            console.log(`🎬 Video ${index} loaded:`, data);
            setIsLoading(false);
            setHasError(false);
          }}
          onError={(error) => {
            console.error(`🎬 Video ${index} error:`, error);
            console.error(`🎬 Error details:`, {
              errorCode: error.error?.errorCode,
              errorString: error.error?.errorString,
              errorException: error.error?.errorException
            });
            setHasError(true);
            setIsLoading(false);
          }}
          onLoadStart={() => {
            console.log(`🎬 Video ${index} load started`);
            setIsLoading(true);
          }}
          onProgress={(data) => {
            // Optional: Handle progress updates
          }}
          onEnd={() => {
            console.log(`🎬 Video ${index} ended`);
          }}
        />
      ) : (
        <View style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: '#333'
        }}>
          {isLoading && !hasError ? (
            <View style={{ alignItems: 'center' }}>
              <Icon name="loading" size={48} color="#89D84F" />
              <Text style={{ color: 'white', fontSize: 16, marginTop: 16 }}>Loading video...</Text>
            </View>
          ) : hasError ? (
            <View style={{ alignItems: 'center' }}>
              <Icon name="error" size={48} color="#ff4444" />
              <Text style={{ color: 'white', fontSize: 16, marginTop: 16, textAlign: 'center' }}>
                Video playback error
              </Text>
              <Text style={{ color: '#999', fontSize: 14, marginTop: 8, textAlign: 'center' }}>
                This video format is not supported
              </Text>
              <TouchableOpacity
                style={{
                  backgroundColor: '#89D84F',
                  paddingHorizontal: 16,
                  paddingVertical: 8,
                  borderRadius: 8,
                  marginTop: 16
                }}
                onPress={() => {
                  setHasError(false);
                  setIsLoading(true);
                }}
              >
                <Text style={{ color: 'black', fontWeight: 'bold' }}>Retry</Text>
              </TouchableOpacity>
            </View>
          ) : !isValidVideoUrl(reel.videoUrl) ? (
            <View style={{ alignItems: 'center' }}>
              <Icon name="video-library" size={48} color="#666" />
              <Text style={{ color: 'white', fontSize: 16, marginTop: 16, textAlign: 'center' }}>
                Invalid video URL
              </Text>
              <Text style={{ color: '#999', fontSize: 14, marginTop: 8, textAlign: 'center' }}>
                {reel.videoUrl}
              </Text>
            </View>
          ) : (
            <View style={{ alignItems: 'center' }}>
              <Icon name="video-library" size={48} color="#666" />
              <Text style={{ color: 'white', fontSize: 16, marginTop: 16 }}>No video available</Text>
            </View>
          )}
        </View>
      )}
      
      {/* Gradient overlay for better text readability */}
      <View
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '30%',
          backgroundColor: 'rgba(0, 0, 0, 0.3)',
        }}
      />
    </View>
  );
};

export default VideoPlayer;

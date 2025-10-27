import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import {
  View,
  Text,
  Dimensions,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  ActivityIndicator,
  Animated,
  PanResponder,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRoute, useFocusEffect } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import ReelItem from './ReelItem';
import CommentsModal from './CommentsModal';
import { VideoStates, LikedVideos, Comments, CommentLikes, SavedVideos, Comment } from './types';
import { useSavedVideos } from '../../../contexts/SavedVideosContext';
import { useAuth } from '../../../contexts/AuthContext';
import FirestoreService from '../../../services/FirestoreService';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

const ReelsPage = () => {
  const route = useRoute();
  const { savedVideos, toggleSave } = useSavedVideos();
  const { user } = useAuth();
  const insets = useSafeAreaInsets();
  
  // Calculate available height for video content
  // Use full screen height and let bottom nav overlay
  const availableHeight = screenHeight;
  
  // State management
  const [reelsData, setReelsData] = useState<any[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [videoStates, setVideoStates] = useState<VideoStates>({});
  const [likedVideos, setLikedVideos] = useState<LikedVideos>({});
  const [comments, setComments] = useState<Comments>({});
  const [showComments, setShowComments] = useState(false);
  const [newComment, setNewComment] = useState('');
  const [commentLikes, setCommentLikes] = useState<CommentLikes>({});
  const [isMuted, setIsMuted] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isPageFocused, setIsPageFocused] = useState(false);
  const [showHeartAnimation, setShowHeartAnimation] = useState(false);
  
  // Helper function to remove duplicates from reels data
  const removeDuplicateReels = (reels: any[]) => {
    const seen = new Set();
    return reels.filter(reel => {
      if (seen.has(reel.id)) {
        console.warn(`🎬 Duplicate reel found: ${reel.id}`);
        return false;
      }
      seen.add(reel.id);
      return true;
    });
  };
  
  // Refs
  const scrollViewRef = useRef<ScrollView>(null);
  const heartScale = useRef(new Animated.Value(0)).current;
  const lastTap = useRef(0);
  const tapTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Fetch reels data from Firebase with caching
  useEffect(() => {
    const fetchReelsData = async () => {
      try {
        setLoading(true);
        setError(null);
        console.log('🎬 ReelsPage: Fetching reels from Firebase...');
        
        // Fetch fewer reels initially for faster loading
        const reels = await FirestoreService.getReels(10);
        console.log('🎬 ReelsPage: Firebase reels result:', reels);
        
        if (reels && reels.length > 0) {
          const uniqueReels = removeDuplicateReels(reels);
          setReelsData(uniqueReels);
          console.log('🎬 ReelsPage: Using Firebase data');
          
          // Load more reels in background after initial load
          setTimeout(async () => {
            try {
              const moreReels = await FirestoreService.getReels(20);
              if (moreReels && moreReels.length > 0) {
                const uniqueMoreReels = removeDuplicateReels(moreReels);
                setReelsData(prevReels => {
                  // Filter out duplicates based on ID
                  const existingIds = new Set(prevReels.map(reel => reel.id));
                  const newReels = uniqueMoreReels.filter(reel => !existingIds.has(reel.id));
                  return [...prevReels, ...newReels];
                });
                console.log('🎬 ReelsPage: Loaded additional reels in background');
              }
            } catch (err) {
              console.log('🎬 ReelsPage: Background load failed, using initial data');
            }
          }, 1000);
        } else {
          setError('No reels available');
          console.log('🎬 ReelsPage: No reels found in Firebase');
        }
      } catch (err) {
        console.error('🎬 ReelsPage: Error fetching reels:', err);
        setError('Failed to load reels');
      } finally {
        setLoading(false);
        console.log('🎬 ReelsPage: Loading finished');
      }
    };

    fetchReelsData();
  }, []);

  // Handle page focus/blur
  useFocusEffect(
    useCallback(() => {
      console.log('🎬 ReelsPage: Page focused');
      setIsPageFocused(true);
      
      return () => {
        console.log('🎬 ReelsPage: Page blurred');
        setIsPageFocused(false);
      };
    }, [])
  );

  // Preload next video when current index changes
  useEffect(() => {
    if (currentIndex < reelsData.length - 1) {
      // Preload next video
      const nextVideo = reelsData[currentIndex + 1];
      if (nextVideo && nextVideo.videoUrl) {
        console.log(`🎬 Preloading next video: ${currentIndex + 1}`);
        // The video will be loaded when the component renders
      }
    }
  }, [currentIndex, reelsData]);

  // Load comments and like status from Firestore when current video changes
  useEffect(() => {
    const loadVideoData = async () => {
      if (reelsData[currentIndex]?.id && user?.uid) {
        const reelId = reelsData[currentIndex].id;
        try {
          // Load comments
          const firestoreComments = await FirestoreService.getComments(reelId);
          setComments(prev => ({
            ...prev,
            [reelId]: firestoreComments
          }));
          
          // Load like status
          const isLiked = await FirestoreService.getVideoLikeStatus(reelId, user.uid);
          setLikedVideos(prev => ({
            ...prev,
            [currentIndex]: isLiked
          }));
        } catch (error) {
          console.error('Error loading video data:', error);
        }
      }
    };

    loadVideoData();
  }, [currentIndex, reelsData, user]);

  // Handle starting index from navigation params
  useEffect(() => {
    const startIndex = (route.params as any)?.startIndex || 0;
    setCurrentIndex(startIndex);
  }, [route.params]);

  // PanResponder to block gestures at boundaries
  const panResponder = useMemo(() => PanResponder.create({
    onMoveShouldSetPanResponder: (evt, gestureState) => {
      if (currentIndex === reelsData.length - 1 && gestureState.dy < -20) {
        return true;
      }
      if (currentIndex === 0 && gestureState.dy > 20) {
        return true;
      }
      return false;
    },
    onPanResponderGrant: () => {},
    onPanResponderMove: () => {},
    onPanResponderRelease: () => {},
  }), [currentIndex, reelsData.length]);

  // Scroll handling
         const handleScroll = useCallback((event: any) => {
           const contentOffset = event.nativeEvent.contentOffset;
           const maxScrollY = (reelsData.length - 1) * screenHeight;
    
    if (contentOffset.y > maxScrollY || contentOffset.y < 0) {
      if (scrollViewRef.current) {
        scrollViewRef.current.scrollTo({
          y: Math.min(Math.max(contentOffset.y, 0), maxScrollY),
          animated: false,
        });
      }
      return;
    }
    
    const index = Math.round(contentOffset.y / screenHeight);
    const clampedIndex = Math.min(Math.max(index, 0), reelsData.length - 1);
    
    if (clampedIndex !== currentIndex) {
      setCurrentIndex(clampedIndex);
    }
  }, [currentIndex, reelsData.length]);

         const handleMomentumScrollEnd = useCallback((event: any) => {
           const contentOffset = event.nativeEvent.contentOffset;
           const maxScrollY = (reelsData.length - 1) * screenHeight;
    
    if (contentOffset.y > maxScrollY || contentOffset.y < 0) {
      const clampedY = Math.min(Math.max(contentOffset.y, 0), maxScrollY);
      if (scrollViewRef.current) {
        scrollViewRef.current.scrollTo({
          y: clampedY,
          animated: true,
        });
      }
      return;
    }
    
    const index = Math.round(contentOffset.y / screenHeight);
    const clampedIndex = Math.min(Math.max(index, 0), reelsData.length - 1);
    
    setCurrentIndex(clampedIndex);
    
    if (scrollViewRef.current) {
      const targetY = clampedIndex * screenHeight;
      if (Math.abs(contentOffset.y - targetY) > 1) {
        scrollViewRef.current.scrollTo({
          y: targetY,
          animated: true,
        });
      }
    }
  }, [reelsData.length]);

  // Video controls
  const togglePlayPause = useCallback(() => {
    setVideoStates(prev => ({
      ...prev,
      [currentIndex]: !prev[currentIndex]
    }));
  }, [currentIndex]);



  // Utility functions
  const formatNumber = useCallback((num: number) => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  }, []);

  const toggleMute = useCallback(() => {
    setIsMuted(prev => !prev);
  }, []);

  // Comment handling
  const handleAddComment = useCallback(async (reelId: string, commentText: string) => {
    if (commentText.trim()) {
      const commentData = {
        user: user?.name || '@you',
        text: commentText.trim(),
        likes: 0,
        isLiked: false,
      };
      
      const success = await FirestoreService.addComment(reelId, commentData);
      if (success) {
        // Refresh comments from Firestore
        const updatedComments = await FirestoreService.getComments(reelId);
        setComments(prev => ({
          ...prev,
          [reelId]: updatedComments
        }));
      }
    }
  }, [user]);

  const toggleCommentLike = useCallback(async (reelId: string, commentId: string) => {
    if (user?.uid) {
      const success = await FirestoreService.toggleCommentLike(reelId, commentId, user.uid);
      if (success) {
        // Refresh comments from Firestore to get updated like status
        const updatedComments = await FirestoreService.getComments(reelId);
        setComments(prev => ({
          ...prev,
          [reelId]: updatedComments
        }));
      }
    }
  }, [user]);

  // Action handlers
  const handleLike = useCallback(async (videoIndex: number) => {
    if (user?.uid && reelsData[videoIndex]?.id) {
      const reelId = reelsData[videoIndex].id;
      const result = await FirestoreService.toggleVideoLike(reelId, user.uid);
      
      if (result.success) {
        // Update local state
        setLikedVideos(prev => ({
          ...prev,
          [videoIndex]: result.isLiked
        }));
        
        // Update the reel data with new like count
        setReelsData(prev => prev.map((reel, index) => 
          index === videoIndex 
            ? { ...reel, likes: result.newLikeCount, isLiked: result.isLiked }
            : reel
        ));
      }
    }
  }, [user, reelsData]);

  const handleDoubleTap = useCallback(async () => {
    // Trigger like functionality
    await handleLike(currentIndex);
    
    // Show heart animation
    setShowHeartAnimation(true);
    heartScale.setValue(0);
    Animated.sequence([
      Animated.timing(heartScale, {
        toValue: 1.5,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.timing(heartScale, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start(() => {
      setShowHeartAnimation(false);
    });
  }, [currentIndex, heartScale, handleLike]);

  const handleTap = useCallback(() => {
    const now = Date.now();
    const DOUBLE_TAP_DELAY = 300;
    
    if (tapTimeout.current) {
      clearTimeout(tapTimeout.current);
    }
    
    if (lastTap.current && (now - lastTap.current) < DOUBLE_TAP_DELAY) {
      if (tapTimeout.current) {
        clearTimeout(tapTimeout.current);
        tapTimeout.current = null;
      }
      handleDoubleTap();
      lastTap.current = 0;
    } else {
      lastTap.current = now;
      tapTimeout.current = setTimeout(() => {
        togglePlayPause();
        tapTimeout.current = null;
      }, DOUBLE_TAP_DELAY);
    }
  }, [handleDoubleTap, togglePlayPause]);

  const handleSave = useCallback((videoIndex: number) => {
    toggleSave(videoIndex);
  }, [toggleSave]);

  const handleShare = useCallback((videoIndex: number) => {
    const reel = reelsData[videoIndex];
    if (reel) {
      console.log('Sharing video:', reel.title);
      // Here you can implement actual sharing functionality
      // For example: Share.open({ message: `Check out this video: ${reel.title}` });
    }
  }, [reelsData]);


  // Cleanup
  useEffect(() => {
    return () => {
      if (tapTimeout.current) {
        clearTimeout(tapTimeout.current);
      }
    };
  }, []);

  // Loading state
  if (loading) {
    return (
      <View style={{ flex: 1, backgroundColor: '#000', justifyContent: 'center', alignItems: 'center' }}>
        <StatusBar barStyle="light-content" backgroundColor="#000" />
        <View style={{ alignItems: 'center' }}>
          <ActivityIndicator size="large" color="#89D84F" />
          <Text style={{ color: 'white', marginTop: 16, fontSize: 16, fontWeight: 'bold' }}>
            Loading reels...
          </Text>
          <Text style={{ color: '#999', marginTop: 8, fontSize: 14, textAlign: 'center' }}>
            Fetching the latest content
          </Text>
        </View>
      </View>
    );
  }

  // Error state
  if (error) {
    return (
      <View style={{ flex: 1, backgroundColor: '#000', justifyContent: 'center', alignItems: 'center' }}>
        <StatusBar barStyle="light-content" backgroundColor="#000" />
        <Icon name="error" size={48} color="#ff4444" />
        <Text style={{ color: 'white', marginTop: 16, fontSize: 16, textAlign: 'center' }}>{error}</Text>
        <TouchableOpacity 
          onPress={async () => {
            try {
              setLoading(true);
              setError(null);
              const reels = await FirestoreService.getReels(50);
              if (reels && reels.length > 0) {
                const uniqueReels = removeDuplicateReels(reels);
                setReelsData(uniqueReels);
              } else {
                setError('No reels available');
              }
            } catch (err) {
              setError('Failed to load reels');
            } finally {
              setLoading(false);
            }
          }}
          style={{ 
            backgroundColor: '#89D84F', 
            paddingHorizontal: 20, 
            paddingVertical: 10, 
            borderRadius: 8, 
            marginTop: 16 
          }}
        >
          <Text style={{ color: 'black', fontWeight: 'bold' }}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // Empty state
  if (reelsData.length === 0) {
    return (
      <View style={{ flex: 1, backgroundColor: '#000', justifyContent: 'center', alignItems: 'center' }}>
        <StatusBar barStyle="light-content" backgroundColor="#000" />
        <Icon name="video-library" size={48} color="#666" />
        <Text style={{ color: 'white', marginTop: 16, fontSize: 16, textAlign: 'center' }}>
          No reels available
        </Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: '#000' }}>
      <StatusBar barStyle="light-content" backgroundColor="#000" />
      
             {/* Header - Instagram Reels Style */}
             <View
               style={{
                 position: 'absolute',
                 top: 0,
                 left: 0,
                 right: 0,
                 zIndex: 10,
                 flexDirection: 'row',
                 justifyContent: 'space-between',
                 alignItems: 'center',
                 paddingHorizontal: 20,
                 paddingTop: insets.top + 10,
                 paddingBottom: 10,
                 backgroundColor: 'transparent',
               }}
             >
               <Text style={{ 
                 color: 'white', 
                 fontSize: 16, 
                 fontWeight: 'bold',
                 textShadowColor: 'rgba(0, 0, 0, 0.8)',
                 textShadowOffset: { width: 0, height: 1 },
                 textShadowRadius: 3,
               }}>
                 Reels
               </Text>
               <TouchableOpacity 
                 onPress={toggleMute}
                 style={{
                   backgroundColor: 'rgba(0, 0, 0, 0.3)',
                   borderRadius: 20,
                   padding: 8,
                 }}
               >
                 <Icon 
                   name={isMuted ? "volume-off" : "volume-up"} 
                   size={20} 
                   color="white" 
                 />
               </TouchableOpacity>
             </View>

      {/* Reels ScrollView */}
      <View style={{ flex: 1 }} {...panResponder.panHandlers}>
        <ScrollView
          ref={scrollViewRef}
          pagingEnabled={true}
          showsVerticalScrollIndicator={false}
          onMomentumScrollEnd={handleMomentumScrollEnd}
          onScroll={handleScroll}
          scrollEventThrottle={16}
          decelerationRate="normal"
                 snapToInterval={screenHeight}
                 snapToAlignment="start"
                 bounces={false}
                 bouncesZoom={false}
                 alwaysBounceVertical={false}
                 contentInsetAdjustmentBehavior="never"
                 style={{ flex: 1 }}
                 removeClippedSubviews={true}
                 contentContainerStyle={{
                   height: reelsData.length * screenHeight,
                   padding: 0,
                   margin: 0,
                 }}
        >
          {reelsData.map((reel, index) => {
            // Only render videos that are near the current view (lazy loading)
            const shouldRender = Math.abs(index - currentIndex) <= 2;
            
            return (
                     <View
                       key={`reel-${reel.id}-${index}`}
                       style={{
                         width: screenWidth,
                         height: screenHeight,
                         margin: 0,
                         padding: 0,
                       }}
                     >
                {shouldRender ? (
                  <TouchableOpacity
                    activeOpacity={1}
                    onPress={handleTap}
                    style={{ 
                      flex: 1,
                      margin: 0,
                      padding: 0,
                    }}
                  >
                           <ReelItem
                             reel={reel}
                             index={index}
                             currentIndex={currentIndex}
                             videoStates={videoStates}
                             isMuted={isMuted}
                             isPageFocused={isPageFocused}
                             likedVideos={likedVideos}
                             savedVideos={savedVideos}
                             comments={comments}
                             onLike={handleLike}
                             onComment={() => setShowComments(true)}
                             onSave={handleSave}
                             onShare={handleShare}
                             formatNumber={formatNumber}
                             height={screenHeight}
                           />
                  </TouchableOpacity>
                ) : (
                  <View style={{ 
                    flex: 1, 
                    backgroundColor: '#000', 
                    justifyContent: 'center', 
                    alignItems: 'center' 
                  }}>
                    <Text style={{ color: '#666', fontSize: 14 }}>
                      Loading...
                    </Text>
                  </View>
                )}
              </View>
            );
          })}
        </ScrollView>
      </View>

      {/* Double Tap Heart Animation */}
      {showHeartAnimation && (
        <View
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            justifyContent: 'center',
            alignItems: 'center',
            pointerEvents: 'none',
            zIndex: 1000,
          }}
        >
          <Animated.View
            style={{
              transform: [{ scale: heartScale }],
            }}
          >
            <Icon name="favorite" size={80} color="#ff3040" />
          </Animated.View>
        </View>
      )}

      {/* Comments Modal */}
      <CommentsModal
        visible={showComments}
        onClose={() => setShowComments(false)}
        comments={comments[reelsData[currentIndex]?.id] || []}
        newComment={newComment}
        setNewComment={setNewComment}
        onAddComment={() => {
          if (newComment.trim()) {
            handleAddComment(reelsData[currentIndex]?.id, newComment);
            setNewComment('');
          }
        }}
        onToggleCommentLike={(commentId: string) => {
          toggleCommentLike(reelsData[currentIndex]?.id, commentId);
        }}
        commentLikes={commentLikes[reelsData[currentIndex]?.id] || {}}
        formatNumber={formatNumber}
      />
    </View>
  );
};

export default ReelsPage;

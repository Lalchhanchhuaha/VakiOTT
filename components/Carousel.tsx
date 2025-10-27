// Carousel.tsx
import React, { JSX, useRef, useState, useEffect, useMemo } from "react";
import {
  View,
  Image,
  Animated,
  Dimensions,
  PanResponder,
  StyleSheet,
  Easing,
  TouchableOpacity,
  ActivityIndicator,
  Text,
} from "react-native";
import FirestoreService, { CarouselItem } from "../app/services/FirestoreService";

const { width } = Dimensions.get("window");
const CARD_WIDTH = width * 0.65;
const CARD_HEIGHT = CARD_WIDTH * 1.4;
const SPACING = 70; // horizontal gap between stack positions
const SWIPE_THRESHOLD = 120;

interface CarouselProps {
  navigation?: any;
}

export default function Carousel({ navigation }: CarouselProps): JSX.Element {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [carouselData, setCarouselData] = useState<CarouselItem[]>([]);
  const [loading, setLoading] = useState(true);

  // Animation refs and values - moved to top to avoid hook order issues
  const position = useRef<Animated.Value>(new Animated.Value(0)).current;
  const carouselOffset = useRef<Animated.Value>(new Animated.Value(0)).current;

  useEffect(() => {
    fetchCarouselData();
  }, []);

  // PanResponder - recreated when carouselData changes
  const panResponder = useMemo(() => {
    if (carouselData.length === 0) return null;
    
    return PanResponder.create({
      onMoveShouldSetPanResponder: (_, g) => Math.abs(g.dx) > 10,
      onPanResponderMove: Animated.event([null, { dx: position }], {
        useNativeDriver: false,
      }),
      onPanResponderRelease: (_, { dx }) => {
        if (dx < -SWIPE_THRESHOLD) {
          // swipe left => go to next
          Animated.timing(position, {
            toValue: -width,
            duration: 350,
            easing: Easing.bezier(0.25, 0.1, 0.25, 1),
            useNativeDriver: false,
          }).start(() => {
            // Update index and carousel offset
            setActiveIndex((prev) => (prev + 1) % carouselData.length);
            carouselOffset.setValue((carouselOffset as any)._value - SPACING);
            // Reset position smoothly
            Animated.timing(position, {
              toValue: 0,
              duration: 150,
              easing: Easing.out(Easing.quad),
              useNativeDriver: false,
            }).start();
          });
        } else if (dx > SWIPE_THRESHOLD) {
          // swipe right => go to previous
          Animated.timing(position, {
            toValue: width,
            duration: 350,
            easing: Easing.bezier(0.25, 0.1, 0.25, 1),
            useNativeDriver: false,
          }).start(() => {
            // Update index and carousel offset
            setActiveIndex((prev) => (prev - 1 + carouselData.length) % carouselData.length);
            carouselOffset.setValue((carouselOffset as any)._value + SPACING);
            // Reset position smoothly
            Animated.timing(position, {
              toValue: 0,
              duration: 150,
              easing: Easing.out(Easing.quad),
              useNativeDriver: false,
            }).start();
          });
        } else {
          Animated.timing(position, {
            toValue: 0,
            duration: 200,
            easing: Easing.out(Easing.quad),
            useNativeDriver: false,
          }).start();
        }
      },
      onPanResponderTerminate: () => {
        Animated.timing(position, { 
          toValue: 0, 
          duration: 200,
          easing: Easing.out(Easing.quad),
          useNativeDriver: false 
        }).start();
      },
    });
  }, [carouselData.length]);

  const fetchCarouselData = async () => {
    try {
      setLoading(true);
      const data = await FirestoreService.getCarouselImages(5);
      setCarouselData(data);
    } catch (error) {
      console.error('Error fetching carousel data:', error);
      // Fallback to static data if Firestore fails
      setCarouselData([
        { id: '1', src: require("../assets/images/amawii.jpg"), title: 'Amawii', type: 'movie' },
        { id: '2', src: require("../assets/images/ambush.png"), title: 'Ambush', type: 'movie' },
        { id: '3', src: require("../assets/images/kan-chhungkua-poster.jpg"), title: 'Kan Chhungkua', type: 'series' },
        { id: '4', src: require("../assets/images/mawla-mawli.jpg"), title: 'Mawla Mawli', type: 'movie' },
        { id: '5', src: require("../assets/images/saii.jpg"), title: 'Saii', type: 'movie' },
      ]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#89D84F" />
          <Text style={styles.loadingText}>Loading featured content...</Text>
        </View>
      </View>
    );
  }

  if (carouselData.length === 0) {
    return (
      <View style={styles.container}>
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>🎬 No featured content available</Text>
          <Text style={[styles.loadingText, { fontSize: 14, marginTop: 8, opacity: 0.7 }]}>
            Add content to your Firestore collections to see featured items here
          </Text>
        </View>
      </View>
    );
  }

  // If only one item, render a simple static display
  if (carouselData.length === 1) {
    const item = carouselData[0];
    return (
      <View style={styles.container}>
        <View style={styles.singleItemContainer}>
          <TouchableOpacity
            onPress={() => {
              if (navigation) {
                navigation.navigate('VideoDetail', {
                  videoId: item.id,
                  contentType: item.type,
                });
              }
            }}
            activeOpacity={0.9}
          >
            <Image 
              source={typeof item.src === 'string' ? { uri: item.src } : item.src} 
              style={styles.singleItemImage} 
              resizeMode="cover"
            />
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  // position = dx of active card while dragging
  // carouselOffset = the overall carousel position (doesn't reset)


  return (
    <View style={styles.container}>
      {carouselData.map((item, i) => {
        // compute circular offset relative to activeIndex:
        let offset = i - activeIndex;
        const half = Math.floor(carouselData.length / 2);
        if (offset > half) offset -= carouselData.length;
        if (offset < -half) offset += carouselData.length;

        // base numeric offset (where card sits when not interacting)
        const base = offset * SPACING;

        // determine how neighbor should react while dragging:
        // alphaLeft is how much the card shifts when active is dragged left (position negative)
        // alphaRight is how much the card shifts when active is dragged right (position positive)
        const alphaLeft = offset === 0 ? 1 : offset === 1 ? SPACING / width : 0;
        const alphaRight = offset === 0 ? 1 : offset === -1 ? SPACING / width : 0;

        // translateX as interpolation (always returns AnimatedInterpolation<number>)
        const translateX: Animated.AnimatedInterpolation<number> =
          position.interpolate({
            inputRange: [-width, -width*0.75, -width*0.5, -width*0.25, 0, width*0.25, width*0.5, width*0.75, width],
            outputRange: [
              base - width * alphaLeft, // when swiping left heavily
              base - width * alphaLeft * 0.75, // when swiping left heavily
              base - (width * alphaLeft) / 2, // when swiping left moderately
              base - (width * alphaLeft) / 4, // when swiping left lightly
              base,                     // resting
              base + (width * alphaRight) / 4, // when swiping right lightly
              base + (width * alphaRight) / 2, // when swiping right moderately
              base + width * alphaRight * 0.75, // when swiping right heavily
              base + width * alphaRight,// when swiping right heavily
            ],
            extrapolate: "clamp",
          });

        // scale: baseScale is numeric; neighbors animate toward 1 when becoming active
        const baseScale = 1 - Math.min(Math.abs(offset) * 0.08, 0.4);
        const scale: Animated.AnimatedInterpolation<number> = position.interpolate({
          inputRange: [-width, -width*0.75, -width*0.5, -width*0.25, 0, width*0.25, width*0.5, width*0.75, width],
          outputRange: [
            // when swiping left: the right neighbor (offset=1) should grow toward 1
            offset === 1 ? 1 : baseScale,
            offset === 1 ? 0.98 : baseScale,
            offset === 1 ? 0.95 : baseScale,
            offset === 1 ? 0.92 : baseScale,
            baseScale,
            offset === -1 ? 0.92 : baseScale,
            offset === -1 ? 0.95 : baseScale,
            offset === -1 ? 0.98 : baseScale,
            // when swiping right: the left neighbor (offset=-1) should grow toward 1
            offset === -1 ? 1 : baseScale,
          ],
          extrapolate: "clamp",
        });

        // opacity: hide far-away cards
        const opacity = Math.abs(offset) > 3 ? 0 : 1;

        // zIndex so center card is on top
        const zIndex = 100 - Math.abs(offset);

        // only the center (offset 0) card gets the pan handlers
        const isTop = offset === 0;

        return (
          <Animated.View
            key={item.id}
            {...(isTop && panResponder ? panResponder.panHandlers : {})}
            style={[
              styles.card,
              {
                transform: [{ translateX }, { scale }],
                zIndex,
                opacity,
              },
            ]}
            pointerEvents={isTop ? "auto" : "none"}
          >
            <TouchableOpacity
              onPress={() => {
                if (navigation) {
                  navigation.navigate('VideoDetail', {
                    videoId: item.id,
                    contentType: item.type,
                  });
                }
              }}
              activeOpacity={0.9}
            >
              <Image 
                source={typeof item.src === 'string' ? { uri: item.src } : item.src} 
                style={styles.image} 
                resizeMode="cover"
              />
            </TouchableOpacity>
          </Animated.View>
        );
      })}
      
      {/* Page Indicators */}
      <View style={styles.indicatorContainer}>
        {carouselData.map((_, index) => (
          <View
            key={index}
            style={[
              styles.indicator,
              {
                backgroundColor: index === activeIndex ? '#007AFF' : '#C7C7CC',
                width: index === activeIndex ? 12 : 8,
                height: index === activeIndex ? 12 : 8,
              },
            ]}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: CARD_HEIGHT + 120,
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
    position: "relative",
  },
  loadingContainer: {
    justifyContent: "center",
    alignItems: "center",
    height: CARD_HEIGHT + 120,
  },
  loadingText: {
    color: "#89D84F",
    fontSize: 16,
    marginTop: 10,
    textAlign: "center",
  },
  singleItemContainer: {
    justifyContent: "center",
    alignItems: "center",
    height: CARD_HEIGHT + 120,
  },
  singleItemImage: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    borderRadius: 14,
    shadowColor: "#000",
    shadowOpacity: 0.18,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 12,
    elevation: 8,
  },
  card: {
    position: "absolute",
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    borderRadius: 14,
    overflow: "hidden",
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOpacity: 0.18,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 12,
    elevation: 8,
  },
  image: {
    width: "100%",
    height: "100%",
  },
  indicatorContainer: {
    position: "absolute",
    bottom: 10,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
  },
  indicator: {
    borderRadius: 6,
  },
});

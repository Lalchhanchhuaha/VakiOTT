import { NavigationProp } from '@react-navigation/native';

export const navigateToVideoDetail = (
  navigation: NavigationProp<any>,
  videoId: number,
  videoData?: any
) => {
  navigation.navigate('VideoDetail', {
    videoId,
    videoData
  });
};

export const createImagePressHandler = (
  navigation: NavigationProp<any>,
  videoId: number,
  videoData?: any
) => {
  return () => navigateToVideoDetail(navigation, videoId, videoData);
};

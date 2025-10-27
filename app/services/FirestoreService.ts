import firestore from '@react-native-firebase/firestore';

export interface ContentItem {
  id: string;
  title: string;
  image: string;
  poster?: string;
  production?: string;
  stackedImages?: string[];
  seasons?: number;
  episodes?: number;
  duration?: string;
  quality?: string;
  rating?: number;
  overview?: string;
  cast?: any[];
  type?: 'movie' | 'series' | 'short_film' | 'documentary';
  year?: number;
  createdAt?: any;
  updatedAt?: any;
  isActive?: boolean;
}

export interface CarouselItem {
  id: string;
  src: string;
  title: string;
  type: string;
}

export interface ReelItem {
  id: string;
  title: string;
  description: string;
  videoUrl: string;
  thumbnailUrl: string;
  likes: number;
  comments: number;
  shares: number;
  views: number;
  isActive: boolean;
  tags: string[];
  isLiked: boolean;
  isSaved: boolean;
}

class FirestoreService {
  // Fetch movies from movies collection
  async getMovies(limit: number = 10): Promise<ContentItem[]> {
    try {
      const snapshot = await firestore()
        .collection('movies')
        .limit(limit)
        .get();

      const movies = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
      })) as ContentItem[];

      return movies;
    } catch (error) {
      console.error('Error fetching movies:', error);
      return [];
    }
  }

  // Fetch series from series collection
  async getSeries(limit: number = 10): Promise<ContentItem[]> {
    try {
      const snapshot = await firestore()
        .collection('series')
        .limit(limit)
        .get();

      return snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
      })) as ContentItem[];
    } catch (error) {
      console.error('Error fetching series:', error);
      return [];
    }
  }

  // Fetch short films from short_film collection
  async getShortFilms(limit: number = 10): Promise<ContentItem[]> {
    try {
      const snapshot = await firestore()
        .collection('short_film')
        .limit(limit)
        .get();

      return snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
      })) as ContentItem[];
    } catch (error) {
      console.error('Error fetching short films:', error);
      return [];
    }
  }

  // Fetch documentary from documentary collection
  async getDocumentary(limit: number = 10): Promise<ContentItem[]> {
    try {
      const snapshot = await firestore()
        .collection('documentary')
        .limit(limit)
        .get();

      return snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
      })) as ContentItem[];
    } catch (error) {
      console.error('Error fetching documentary:', error);
      return [];
    }
  }

  // Fetch random images for carousel from all collections
  async getCarouselImages(limit: number = 5): Promise<CarouselItem[]> {
    try {
      const collections = ['movies', 'series', 'short_film', 'documentary'];
      const allItems: CarouselItem[] = [];

      // Fetch from each collection
      for (const collection of collections) {
        try {
          const snapshot = await firestore()
            .collection(collection)
            .limit(10) // Get more to have variety
            .get();

          const items = snapshot.docs.map(doc => {
            const data = doc.data();
            return {
              id: doc.id,
              src: data.image || data.poster || '',
              title: data.title || '',
              type: collection,
            };
          }).filter(item => item.src); // Only include items with valid images

          allItems.push(...items);
        } catch (error) {
          console.error(`Error fetching from ${collection}:`, error);
        }
      }

      // If no items found, return empty array
      if (allItems.length === 0) {
        return [];
      }

      // Shuffle and limit the results
      const shuffled = allItems.sort(() => 0.5 - Math.random());
      return shuffled.slice(0, limit);
    } catch (error) {
      console.error('Error fetching carousel images:', error);
      return [];
    }
  }

  // Get content by ID from any collection
  async getContentById(id: string, type: 'movies' | 'series' | 'short_film' | 'documentary'): Promise<ContentItem | null> {
    try {
      const doc = await firestore()
        .collection(type)
        .doc(id)
        .get();

      if (doc.exists()) {
        return {
          id: doc.id,
          ...doc.data(),
        } as ContentItem;
      }
      return null;
    } catch (error) {
      console.error('Error fetching content by ID:', error);
      return null;
    }
  }

  // Search content across all collections
  async searchContent(query: string, limit: number = 20): Promise<ContentItem[]> {
    try {
      const collections = ['movies', 'series', 'short_film', 'documentary'];
      const allResults: ContentItem[] = [];

      for (const collection of collections) {
        try {
          const snapshot = await firestore()
            .collection(collection)
            .limit(limit)
            .get();

          const results = snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data(),
          })) as ContentItem[];

          // Filter results client-side for search
          const filteredResults = results.filter(item => 
            item.title && item.title.toLowerCase().includes(query.toLowerCase())
          );

          allResults.push(...filteredResults);
        } catch (error) {
          console.error(`Error searching in ${collection}:`, error);
        }
      }

      return allResults.slice(0, limit);
    } catch (error) {
      console.error('Error searching content:', error);
      return [];
    }
  }

  // Fetch reels from reels collection
  async getReels(limit: number = 20): Promise<ReelItem[]> {
    try {
      console.log('🔥 Fetching reels from Firestore...');
      console.log('🔥 Collection: reels, Limit:', limit);
      
      const snapshot = await firestore()
        .collection('reels')
        .limit(limit)
        .get();

      console.log('🔥 Snapshot result:');
      console.log('🔥 - Empty:', snapshot.empty);
      console.log('🔥 - Size:', snapshot.size);
      console.log('🔥 - Docs count:', snapshot.docs.length);
      
      if (snapshot.empty) {
        console.log('🔥 No documents found in reels collection');
        return [];
      }
      
      console.log('🔥 Processing documents...');
      const reels = snapshot.docs.map((doc, index) => {
        const data = doc.data();
        console.log(`🔥 Document ${index + 1}:`, {
          id: doc.id,
          title: data.title,
          hasVideoUrl: !!data.videoUrl,
          hasThumbnail: !!data.thumbnailUrl,
          likes: data.likes,
          isActive: data.isActive,
          rawData: data // Log the complete raw data
        });
        
        // Generate YouTube thumbnail from video URL if it's a YouTube link
        let thumbnailUrl = data.thumbnailUrl;
        if (!thumbnailUrl && data.videoUrl?.includes('youtube.com')) {
          const videoId = data.videoUrl.split('/').pop()?.split('?')[0];
          if (videoId) {
            thumbnailUrl = `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
            console.log(`🔥 Generated YouTube thumbnail for ${data.title}:`, thumbnailUrl);
          }
        }
        
        const processedReel = {
          id: doc.id,
          title: data.title || 'Untitled',
          description: data.description || 'No description available',
          videoUrl: data.videoUrl || '',
          thumbnailUrl: thumbnailUrl || 'https://via.placeholder.com/300x400/333/white?text=No+Thumbnail',
          likes: data.likes || 0,
          comments: data.comments || 0,
          shares: data.shares || 0,
          views: data.views || 0,
          isActive: data.isActive !== false,
          tags: data.tags || [],
          hashtags: data.tags || [], // Map tags to hashtags for compatibility
          username: data.username || 'Unknown User',
          isLiked: data.isLiked || false,
          isSaved: data.isSaved || false,
        } as ReelItem;
        
        console.log(`🔥 Processed reel ${index + 1}:`, {
          id: processedReel.id,
          title: processedReel.title,
          videoUrl: processedReel.videoUrl,
          thumbnailUrl: processedReel.thumbnailUrl,
          likes: processedReel.likes
        });
        return processedReel;
      });

      console.log('🔥 Final result:', {
        totalReels: reels.length,
        reels: reels.map(r => ({ id: r.id, title: r.title }))
      });
      
      return reels;
    } catch (error) {
      console.error('🔥 Error fetching reels:', error);
      console.error('🔥 Error details:', {
        message: (error as Error).message,
        code: (error as any).code,
        stack: (error as Error).stack
      });
      return [];
    }
  }

  // Get a single reel by ID
  async getReelById(reelId: string): Promise<ReelItem | null> {
    try {
      const doc = await firestore()
        .collection('reels')
        .doc(reelId)
        .get();

      if (doc.exists()) {
        return {
          id: doc.id,
          ...doc.data(),
        } as ReelItem;
      }

      return null;
    } catch (error) {
      console.error('Error fetching reel:', error);
      return null;
    }
  }

  // Like a reel
  async likeReel(reelId: string, userId: string): Promise<boolean> {
    try {
      const reelRef = firestore().collection('reels').doc(reelId);
      const userRef = firestore().collection('users').doc(userId);

      await firestore().runTransaction(async (transaction) => {
        const reelDoc = await transaction.get(reelRef);
        const userDoc = await transaction.get(userRef);

        if (!reelDoc.exists() || !userDoc.exists()) {
          throw new Error('Document not found');
        }

        const reelData = reelDoc.data() as ReelItem;
        const userData = userDoc.data() as any;

        const isLiked = userData.likedReels?.includes(reelId) || false;

        if (isLiked) {
          // Unlike
          transaction.update(reelRef, {
            likes: reelData.likes - 1,
          });
          transaction.update(userRef, {
            likedReels: firestore.FieldValue.arrayRemove(reelId),
          });
        } else {
          // Like
          transaction.update(reelRef, {
            likes: reelData.likes + 1,
          });
          transaction.update(userRef, {
            likedReels: firestore.FieldValue.arrayUnion(reelId),
          });
        }
      });

      return true;
    } catch (error) {
      console.error('Error liking reel:', error);
      return false;
    }
  }

  // Save a reel
  async saveReel(reelId: string, userId: string): Promise<boolean> {
    try {
      const userRef = firestore().collection('users').doc(userId);

      await firestore().runTransaction(async (transaction) => {
        const userDoc = await transaction.get(userRef);

        if (!userDoc.exists()) {
          throw new Error('User not found');
        }

        const userData = userDoc.data() as any;
        const isSaved = userData.savedReels?.includes(reelId) || false;

        if (isSaved) {
          // Unsave
          transaction.update(userRef, {
            savedReels: firestore.FieldValue.arrayRemove(reelId),
          });
        } else {
          // Save
          transaction.update(userRef, {
            savedReels: firestore.FieldValue.arrayUnion(reelId),
          });
        }
      });

      return true;
    } catch (error) {
      console.error('Error saving reel:', error);
      return false;
    }
  }

  // Get user's saved reels
  async getSavedReels(userId: string): Promise<ReelItem[]> {
    try {
      const userDoc = await firestore()
        .collection('users')
        .doc(userId)
        .get();

      if (!userDoc.exists()) {
        return [];
      }

      const userData = userDoc.data() as any;
      const savedReelIds = userData.savedReels || [];

      if (savedReelIds.length === 0) {
        return [];
      }

      const reels = await Promise.all(
        savedReelIds.map(async (reelId: string) => {
          const reel = await this.getReelById(reelId);
          return reel;
        })
      );

      return reels.filter(reel => reel !== null) as ReelItem[];
    } catch (error) {
      console.error('Error fetching saved reels:', error);
      return [];
    }
  }

  // Test Firebase connection
  async testFirebaseConnection(): Promise<boolean> {
    try {
      console.log('🔥 Testing Firebase connection...');
      
      // Test 1: Check if Firebase is initialized
      const app = firestore().app;
      console.log('🔥 Firebase app:', app.name);
      
      // Test 2: Try to read from a simple collection
      const testSnapshot = await firestore().collection('reels').limit(1).get();
      console.log('🔥 Test query result:', {
        empty: testSnapshot.empty,
        size: testSnapshot.size,
        docs: testSnapshot.docs.length
      });
      
      return true;
    } catch (error) {
      console.error('🔥 Firebase connection test failed:', error);
      return false;
    }
  }

  // Helper function to add sample reels data (for testing)
  async addSampleReels(): Promise<boolean> {
    try {
      const sampleReels = [
        {
          title: "Amazing Dance Moves",
          description: "Check out these incredible dance moves!",
          videoUrl: "https://example.com/video1.mp4",
          thumbnailUrl: "https://example.com/thumb1.jpg",
          likes: 1250,
          comments: 89,
          shares: 45,
          views: 15000,
          isActive: true,
          tags: ["dance", "music", "viral"],
          isLiked: false,
          isSaved: false
        },
        {
          title: "Epic Adventure",
          description: "An amazing journey through the mountains!",
          videoUrl: "https://example.com/video2.mp4",
          thumbnailUrl: "https://example.com/thumb2.jpg",
          likes: 2100,
          comments: 156,
          shares: 78,
          views: 25000,
          isActive: true,
          tags: ["adventure", "nature", "travel"],
          isLiked: false,
          isSaved: false
        },
        {
          title: "Cooking Tips",
          description: "Learn these amazing cooking techniques!",
          videoUrl: "https://example.com/video3.mp4",
          thumbnailUrl: "https://example.com/thumb3.jpg",
          likes: 890,
          comments: 45,
          shares: 23,
          views: 12000,
          isActive: true,
          tags: ["cooking", "food", "tips"],
          isLiked: false,
          isSaved: false
        }
      ];

      for (const reel of sampleReels) {
        await firestore().collection('reels').add(reel);
      }

      console.log('Sample reels added successfully!');
      return true;
    } catch (error) {
      console.error('Error adding sample reels:', error);
      return false;
    }
  }

  // Comment methods
  async getComments(reelId: string): Promise<any[]> {
    try {
      const commentsSnapshot = await firestore()
        .collection('reels')
        .doc(reelId)
        .collection('comments')
        .orderBy('createdAt', 'desc')
        .get();
      
      return commentsSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
    } catch (error) {
      console.error('Error fetching comments:', error);
      return [];
    }
  }

  async addComment(reelId: string, commentData: {
    user: string;
    text: string;
    likes: number;
    isLiked: boolean;
  }): Promise<boolean> {
    try {
      await firestore()
        .collection('reels')
        .doc(reelId)
        .collection('comments')
        .add({
          ...commentData,
          createdAt: firestore.FieldValue.serverTimestamp(),
          updatedAt: firestore.FieldValue.serverTimestamp()
        });
      
      // Update comment count in reel document
      await firestore()
        .collection('reels')
        .doc(reelId)
        .update({
          comments: firestore.FieldValue.increment(1)
        });
      
      return true;
    } catch (error) {
      console.error('Error adding comment:', error);
      return false;
    }
  }

  async toggleCommentLike(reelId: string, commentId: string, userId: string): Promise<boolean> {
    try {
      const commentRef = firestore()
        .collection('reels')
        .doc(reelId)
        .collection('comments')
        .doc(commentId);
      
      const commentDoc = await commentRef.get();
      if (!commentDoc.exists) {
        return false;
      }
      
      const commentData = commentDoc.data();
      const likedBy = commentData?.likedBy || [];
      const isLiked = likedBy.includes(userId);
      
      if (isLiked) {
        // Remove like
        await commentRef.update({
          likedBy: firestore.FieldValue.arrayRemove(userId),
          likes: firestore.FieldValue.increment(-1)
        });
      } else {
        // Add like
        await commentRef.update({
          likedBy: firestore.FieldValue.arrayUnion(userId),
          likes: firestore.FieldValue.increment(1)
        });
      }
      
      return true;
    } catch (error) {
      console.error('Error toggling comment like:', error);
      return false;
    }
  }

  // Video like methods
  async toggleVideoLike(reelId: string, userId: string): Promise<{ success: boolean; isLiked: boolean; newLikeCount: number }> {
    try {
      const reelRef = firestore().collection('reels').doc(reelId);
      const reelDoc = await reelRef.get();
      
      if (!reelDoc.exists) {
        return { success: false, isLiked: false, newLikeCount: 0 };
      }
      
      const reelData = reelDoc.data();
      const likedBy = reelData?.likedBy || [];
      const currentLikes = reelData?.likes || 0;
      const isLiked = likedBy.includes(userId);
      
      if (isLiked) {
        // Remove like
        await reelRef.update({
          likedBy: firestore.FieldValue.arrayRemove(userId),
          likes: firestore.FieldValue.increment(-1)
        });
        return { 
          success: true, 
          isLiked: false, 
          newLikeCount: Math.max(0, currentLikes - 1) 
        };
      } else {
        // Add like
        await reelRef.update({
          likedBy: firestore.FieldValue.arrayUnion(userId),
          likes: firestore.FieldValue.increment(1)
        });
        return { 
          success: true, 
          isLiked: true, 
          newLikeCount: currentLikes + 1 
        };
      }
    } catch (error) {
      console.error('Error toggling video like:', error);
      return { success: false, isLiked: false, newLikeCount: 0 };
    }
  }

  async getVideoLikeStatus(reelId: string, userId: string): Promise<boolean> {
    try {
      const reelDoc = await firestore().collection('reels').doc(reelId).get();
      if (!reelDoc.exists) {
        return false;
      }
      
      const reelData = reelDoc.data();
      const likedBy = reelData?.likedBy || [];
      return likedBy.includes(userId);
    } catch (error) {
      console.error('Error getting video like status:', error);
      return false;
    }
  }

}

export default new FirestoreService();

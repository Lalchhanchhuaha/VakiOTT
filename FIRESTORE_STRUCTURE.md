# Firestore Collections Structure

This document outlines the structure for your Firestore collections to work with the dynamic landing page and reels functionality.

## Collections Overview

Your Firestore database should have the following collections:
- `movies` - For movie content
- `series` - For TV series content  
- `short_film` - For short film content
- `documentary` - For documentary content
- `reels` - For short-form video content (TikTok/Instagram style)
- `users` - For user data and saved content

## Document Structure

Each document in these collections should follow this structure:

### Movies Collection (`movies`)
```json
{
  "id": "movie_001",
  "title": "Mawli & Mawla",
  "image": "https://example.com/poster.jpg",
  "poster": "https://example.com/poster.jpg",
  "production": "SHOT ON vivo X200 Pro",
  "year": 2025,
  "duration": "02:55:18",
  "quality": "4K UHD",
  "rating": 5,
  "overview": "A thrilling drama that explores complex relationships...",
  "type": "movie",
  "isActive": true,
  "createdAt": "2024-01-01T00:00:00Z",
  "updatedAt": "2024-01-01T00:00:00Z",
  "cast": [
    {
      "name": "Tommy Rosangliana",
      "role": "Lead Actor",
      "image": "https://example.com/actor1.jpg"
    },
    {
      "name": "Rynzuala", 
      "role": "Supporting Actor",
      "image": "https://example.com/actor2.jpg"
    }
  ],
  "stackedImages": [
    "https://example.com/image1.jpg",
    "https://example.com/image2.jpg"
  ]
}
```

### Series Collection (`series`)
```json
{
  "id": "series_001",
  "title": "The Crown",
  "image": "https://example.com/series-poster.jpg",
  "poster": "https://example.com/series-poster.jpg",
  "production": "Netflix Original",
  "year": 2023,
  "duration": "60 min",
  "quality": "4K UHD",
  "rating": 4.5,
  "overview": "A historical drama about the British Royal Family...",
  "type": "series",
  "seasons": 6,
  "episodes": 60,
  "isActive": true,
  "createdAt": "2024-01-01T00:00:00Z",
  "updatedAt": "2024-01-01T00:00:00Z",
  "cast": [
    {
      "name": "Claire Foy",
      "role": "Queen Elizabeth II",
      "image": "https://example.com/claire-foy.jpg"
    }
  ]
}
```

### Short Films Collection (`short_film`)
```json
{
  "id": "short_001",
  "title": "Amawii Chronicles",
  "image": "https://example.com/short-poster.jpg",
  "poster": "https://example.com/short-poster.jpg",
  "production": "Independent Film",
  "year": 2024,
  "duration": "15 min",
  "quality": "HD",
  "rating": 4.2,
  "overview": "A short film exploring cultural themes...",
  "type": "short_film",
  "isActive": true,
  "createdAt": "2024-01-01T00:00:00Z",
  "updatedAt": "2024-01-01T00:00:00Z",
  "cast": [
    {
      "name": "Local Actor",
      "role": "Protagonist",
      "image": "https://example.com/local-actor.jpg"
    }
  ]
}
```

### Documentaries Collection (`documentary`)
```json
{
  "id": "doc_001",
  "title": "Nature's Wonders",
  "image": "https://example.com/doc-poster.jpg",
  "poster": "https://example.com/doc-poster.jpg",
  "production": "BBC Nature",
  "year": 2024,
  "duration": "90 min",
  "quality": "4K UHD",
  "rating": 4.8,
  "overview": "An exploration of natural phenomena...",
  "type": "documentary",
  "isActive": true,
  "createdAt": "2024-01-01T00:00:00Z",
  "updatedAt": "2024-01-01T00:00:00Z",
  "cast": [
    {
      "name": "David Attenborough",
      "role": "Narrator",
      "image": "https://example.com/david-attenborough.jpg"
    }
  ]
}
```

## Required Fields

### All Collections Must Have:
- `id` (string) - Unique identifier
- `title` (string) - Content title
- `image` (string) - Main poster/image URL
- `isActive` (boolean) - Whether content is active/visible
- `createdAt` (timestamp) - Creation date
- `updatedAt` (timestamp) - Last update date

### Optional Fields:
- `poster` (string) - Alternative poster URL
- `production` (string) - Production company/studio
- `year` (number) - Release year
- `duration` (string) - Runtime duration
- `quality` (string) - Video quality (HD, 4K, etc.)
- `rating` (number) - User rating (0-5)
- `overview` (string) - Content description
- `type` (string) - Content type
- `seasons` (number) - Number of seasons (for series)
- `episodes` (number) - Number of episodes (for series)
- `cast` (array) - Cast members with name, role, image
- `stackedImages` (array) - Additional images for carousel

## Firestore Rules

Make sure your Firestore security rules allow read access:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow read access to all content collections
    match /{collection}/{document} {
      allow read: if resource.data.isActive == true;
    }
    
    // Allow authenticated users to read all content
    match /{collection}/{document} {
      allow read: if request.auth != null;
    }
  }
}
```

## Carousel Images

The carousel will automatically fetch random images from all collections. Make sure each document has a valid `image` or `poster` URL for the carousel to work properly.

## Adding Content

To add new content:

1. Go to your Firestore console
2. Create a new document in the appropriate collection
3. Use the document ID as the `id` field
4. Fill in all required fields
5. Set `isActive: true` to make it visible
6. Add `createdAt` and `updatedAt` timestamps

The app will automatically fetch and display the new content!

## Reels Collection (`reels`)

For short-form video content (TikTok/Instagram style reels):

```json
{
  "id": "reel_001",
  "title": "Amazing Dance Moves",
  "description": "Check out these incredible dance moves!",
  "videoUrl": "https://example.com/video1.mp4",
  "thumbnailUrl": "https://example.com/thumb1.jpg",
  "likes": 1250,
  "comments": 89,
  "shares": 45,
  "views": 15000,
  "isActive": true,
  "tags": ["dance", "music", "viral"],
  "isLiked": false,
  "isSaved": false
}
```

### Reels Collection Fields:

- **id**: Unique identifier (use document ID)
- **title**: Short title for the reel
- **description**: Brief description or caption
- **videoUrl**: Direct URL to the video file
- **thumbnailUrl**: Preview image for the reel
- **likes**: Number of likes
- **comments**: Number of comments
- **shares**: Number of shares
- **views**: Total view count
- **isActive**: Whether the reel is visible
- **tags**: Array of hashtags/tags
- **isLiked**: User's like status (for personalization)
- **isSaved**: User's save status (for personalization)

## Users Collection (`users`)

For user data and saved content:

```json
{
  "id": "user_001",
  "email": "user@example.com",
  "fullName": "John Doe",
  "username": "johndoe",
  "avatar": "https://example.com/user_avatar.jpg",
  "bio": "Content creator and movie lover",
  "followers": 1250,
  "following": 340,
  "isActive": true,
  "createdAt": "2024-01-01T00:00:00Z",
  "updatedAt": "2024-01-01T00:00:00Z",
  "savedReels": ["reel_001", "reel_003", "reel_005"],
  "likedReels": ["reel_001", "reel_002", "reel_004"],
  "savedMovies": ["movie_001", "movie_003"],
  "savedSeries": ["series_001"],
  "preferences": {
    "notifications": true,
    "autoPlay": true,
    "dataSaver": false
  }
}
```

### Users Collection Fields:

- **id**: User's unique identifier
- **email**: User's email address
- **fullName**: User's full name
- **username**: Unique username
- **avatar**: Profile picture URL
- **bio**: User biography
- **followers**: Number of followers
- **following**: Number of people they follow
- **isActive**: Account status
- **createdAt**: Account creation timestamp
- **updatedAt**: Last update timestamp
- **savedReels**: Array of saved reel IDs
- **likedReels**: Array of liked reel IDs
- **savedMovies**: Array of saved movie IDs
- **savedSeries**: Array of saved series IDs
- **preferences**: User preferences object

## Firebase Security Rules

Add these security rules to your Firestore:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can read/write their own data
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Public content collections (read-only for authenticated users)
    match /{collection}/{document} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && 
        (resource == null || resource.data.createdBy == request.auth.uid);
    }
    
    // Reels collection
    match /reels/{reelId} {
      allow read: if request.auth != null;
      allow create: if request.auth != null;
      allow update: if request.auth != null && 
        (resource.data.createdBy == request.auth.uid || 
         request.auth.token.admin == true);
      allow delete: if request.auth != null && 
        (resource.data.createdBy == request.auth.uid || 
         request.auth.token.admin == true);
    }
  }
}
```

## Implementation Tips

1. **Video Storage**: Use Firebase Storage for video files
2. **Thumbnails**: Generate thumbnails automatically
3. **CDN**: Consider using a CDN for better video delivery
4. **Compression**: Compress videos for mobile optimization
5. **Analytics**: Track views, likes, and engagement
6. **Moderation**: Implement content moderation for user-generated content

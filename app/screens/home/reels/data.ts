import { Comment } from './types';

export const sampleComments: { [key: string]: Comment[] } = {
  "1": [
    {
      id: "1",
      user: "@adventure_lover",
      text: "This is absolutely breathtaking! 🔥",
      timestamp: "2h",
      likes: 12,
      isLiked: false
    },
    {
      id: "2",
      user: "@travel_enthusiast",
      text: "Where is this? I need to visit!",
      timestamp: "1h",
      likes: 8,
      isLiked: false
    }
  ],
  "2": [
    {
      id: "3",
      user: "@cinema_fan",
      text: "The cinematography is incredible!",
      timestamp: "3h",
      likes: 15,
      isLiked: false
    }
  ],
  "3": [
    {
      id: "4",
      user: "@action_junkie",
      text: "This got my heart racing! 💪",
      timestamp: "4h",
      likes: 23,
      isLiked: false
    },
    {
      id: "5",
      user: "@thrill_seeker",
      text: "More content like this please!",
      timestamp: "2h",
      likes: 7,
      isLiked: false
    }
  ]
};

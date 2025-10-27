// Define VideoDetail interface here to avoid circular import
interface VideoDetail {
  id: number;
  title: string;
  year: number;
  duration: string;
  quality: string;
  rating: number;
  overview: string;
  poster: any;
  cast: CastMember[];
  type?: 'movie' | 'series';
  seasons?: number;
  episodes?: number;
}

interface CastMember {
  id: number;
  name: string;
  role: string;
  image: any;
}

export const videoDetails: VideoDetail[] = [
  {
    id: 1,
    title: "Mawli & Mawla",
    year: 2025,
    duration: "02:55:18",
    quality: "4K UHD",
    rating: 5,
    overview: "A thrilling drama that explores the complex relationships between characters in a modern setting. The story follows the journey of two protagonists as they navigate through life's challenges and discover the true meaning of friendship and loyalty.",
    poster: require("../../../../assets/images/mawla-mawli.jpg"),
    type: 'movie',
    cast: [
      {
        id: 1,
        name: "Tommy Rosangliana",
        role: "Lead Actor",
        image: require("../../../../assets/images/amawii.jpg"),
      },
      {
        id: 2,
        name: "Rynzuala",
        role: "Supporting Actor",
        image: require("../../../../assets/images/vohbik.jpg"),
      },
      {
        id: 3,
        name: "Rosy",
        role: "Lead Actress",
        image: require("../../../../assets/images/saii.jpg"),
      },
      {
        id: 4,
        name: "Gilbert Colney",
        role: "Villain",
        image: require("../../../../assets/images/ambush.png"),
      },
      {
        id: 5,
        name: "Esther Hadashi",
        role: "Supporting Actress",
        image: require("../../../../assets/images/kan-chhungkua-poster.jpg"),
      },
    ],
  },
  {
    id: 2,
    title: "Amawii Chronicles",
    year: 2024,
    duration: "01:45:30",
    quality: "HD",
    rating: 4,
    overview: "An epic adventure that takes viewers on a journey through mystical lands and ancient civilizations. Follow the hero as they uncover secrets that could change the fate of their world forever.",
    poster: require("../../../../assets/images/amawii.jpg"),
    type: 'movie',
    cast: [
      {
        id: 6,
        name: "Amawii Star",
        role: "Hero",
        image: require("../../../../assets/images/amawii.jpg"),
      },
      {
        id: 7,
        name: "Mystic Guide",
        role: "Mentor",
        image: require("../../../../assets/images/vohbik.jpg"),
      },
      {
        id: 8,
        name: "Ancient Guardian",
        role: "Protector",
        image: require("../../../../assets/images/saii.jpg"),
      },
    ],
  },
  {
    id: 3,
    title: "Vohbik's Journey",
    year: 2023,
    duration: "02:15:45",
    quality: "4K UHD",
    rating: 5,
    overview: "A heartwarming story of personal growth and self-discovery. Watch as the protagonist overcomes obstacles and finds their true purpose in life through determination and courage.",
    poster: require("../../../../assets/images/vohbik.jpg"),
    type: 'movie',
    cast: [
      {
        id: 9,
        name: "Vohbik Main",
        role: "Protagonist",
        image: require("../../../../assets/images/vohbik.jpg"),
      },
      {
        id: 10,
        name: "Saii Companion",
        role: "Best Friend",
        image: require("../../../../assets/images/saii.jpg"),
      },
      {
        id: 11,
        name: "Ambush Antagonist",
        role: "Challenger",
        image: require("../../../../assets/images/ambush.png"),
      },
    ],
  },
  {
    id: 4,
    title: "Saii's Story",
    year: 2024,
    duration: "01:30:20",
    quality: "HD",
    rating: 4,
    overview: "A touching narrative about love, loss, and redemption. Experience the emotional journey of a character who must make difficult choices that will impact everyone around them.",
    poster: require("../../../../assets/images/saii.jpg"),
    type: 'movie',
    cast: [
      {
        id: 12,
        name: "Saii Lead",
        role: "Main Character",
        image: require("../../../../assets/images/saii.jpg"),
      },
      {
        id: 13,
        name: "Love Interest",
        role: "Romantic Lead",
        image: require("../../../../assets/images/amawii.jpg"),
      },
      {
        id: 14,
        name: "Family Member",
        role: "Supporting",
        image: require("../../../../assets/images/kan-chhungkua-poster.jpg"),
      },
    ],
  },
  {
    id: 5,
    title: "Ambush Action",
    year: 2025,
    duration: "01:55:10",
    quality: "4K UHD",
    rating: 5,
    overview: "High-octane action sequences and intense drama combine in this thrilling adventure. Experience non-stop excitement as heroes face their greatest challenges yet.",
    poster: require("../../../../assets/images/ambush.png"),
    type: 'movie',
    cast: [
      {
        id: 15,
        name: "Action Hero",
        role: "Lead",
        image: require("../../../../assets/images/ambush.png"),
      },
      {
        id: 16,
        name: "Sidekick",
        role: "Partner",
        image: require("../../../../assets/images/vohbik.jpg"),
      },
      {
        id: 17,
        name: "Villain Master",
        role: "Antagonist",
        image: require("../../../../assets/images/mawla-mawli.jpg"),
      },
    ],
  },
  {
    id: 6,
    title: "Kan Chhungkua",
    year: 2023,
    duration: "02:30:15",
    quality: "HD",
    rating: 4,
    overview: "A cultural masterpiece that celebrates tradition and heritage. This beautiful story brings to life the rich history and customs of a community through stunning visuals and compelling characters.",
    poster: require("../../../../assets/images/kan-chhungkua-poster.jpg"),
    cast: [
      {
        id: 18,
        name: "Cultural Hero",
        role: "Guardian",
        image: require("../../../../assets/images/kan-chhungkua-poster.jpg"),
      },
      {
        id: 19,
        name: "Elder Wisdom",
        role: "Sage",
        image: require("../../../../assets/images/amawii.jpg"),
      },
      {
        id: 20,
        name: "Young Learner",
        role: "Student",
        image: require("../../../../assets/images/saii.jpg"),
      },
    ],
  },
  // Series Data
  {
    id: 6,
    title: "The Crown",
    year: 2016,
    duration: "60 min",
    quality: "4K UHD",
    rating: 5,
    overview: "Follows the political rivalries and romance of Queen Elizabeth II's reign and the events that shaped the second half of the 20th century.",
    poster: require("../../../../assets/images/mawla-mawli.jpg"),
    type: 'series',
    seasons: 6,
    episodes: 60,
    cast: [
      {
        id: 21,
        name: "Claire Foy",
        role: "Queen Elizabeth II",
        image: require("../../../../assets/images/amawii.jpg"),
      },
      {
        id: 22,
        name: "Matt Smith",
        role: "Prince Philip",
        image: require("../../../../assets/images/vohbik.jpg"),
      },
    ],
  },
  {
    id: 7,
    title: "Stranger Things",
    year: 2016,
    duration: "50 min",
    quality: "4K UHD",
    rating: 5,
    overview: "When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces, and one strange little girl.",
    poster: require("../../../../assets/images/kan-chhungkua-poster.jpg"),
    type: 'series',
    seasons: 4,
    episodes: 34,
    cast: [
      {
        id: 23,
        name: "Millie Bobby Brown",
        role: "Eleven",
        image: require("../../../../assets/images/saii.jpg"),
      },
      {
        id: 24,
        name: "Finn Wolfhard",
        role: "Mike Wheeler",
        image: require("../../../../assets/images/ambush.png"),
      },
    ],
  },
  {
    id: 8,
    title: "Breaking Bad",
    year: 2008,
    duration: "45 min",
    quality: "HD",
    rating: 5,
    overview: "A high school chemistry teacher diagnosed with inoperable lung cancer turns to manufacturing and selling methamphetamine in order to secure his family's future.",
    poster: require("../../../../assets/images/ambush.png"),
    type: 'series',
    seasons: 5,
    episodes: 62,
    cast: [
      {
        id: 25,
        name: "Bryan Cranston",
        role: "Walter White",
        image: require("../../../../assets/images/amawii.jpg"),
      },
      {
        id: 26,
        name: "Aaron Paul",
        role: "Jesse Pinkman",
        image: require("../../../../assets/images/vohbik.jpg"),
      },
    ],
  },
  {
    id: 9,
    title: "Game of Thrones",
    year: 2011,
    duration: "55 min",
    quality: "4K UHD",
    rating: 5,
    overview: "Nine noble families fight for control over the lands of Westeros, while an ancient enemy returns after being dormant for millennia.",
    poster: require("../../../../assets/images/saii.jpg"),
    type: 'series',
    seasons: 8,
    episodes: 73,
    cast: [
      {
        id: 27,
        name: "Emilia Clarke",
        role: "Daenerys Targaryen",
        image: require("../../../../assets/images/saii.jpg"),
      },
      {
        id: 28,
        name: "Kit Harington",
        role: "Jon Snow",
        image: require("../../../../assets/images/amawii.jpg"),
      },
    ],
  },
  {
    id: 10,
    title: "The Office",
    year: 2005,
    duration: "22 min",
    quality: "HD",
    rating: 5,
    overview: "A mockumentary on a group of typical office workers, where the workday consists of ego clashes, inappropriate behavior, and tedium.",
    poster: require("../../../../assets/images/vohbik.jpg"),
    type: 'series',
    seasons: 9,
    episodes: 201,
    cast: [
      {
        id: 29,
        name: "Steve Carell",
        role: "Michael Scott",
        image: require("../../../../assets/images/amawii.jpg"),
      },
      {
        id: 30,
        name: "John Krasinski",
        role: "Jim Halpert",
        image: require("../../../../assets/images/vohbik.jpg"),
      },
    ],
  },
];

export const getVideoById = (id: number): VideoDetail | undefined => {
  return videoDetails.find(video => video.id === id);
};

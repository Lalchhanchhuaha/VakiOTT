export interface Series {
  id: number;
  title: string;
  image: any;
  production?: string;
  stackedImages?: string[];
  seasons?: number;
  episodes?: number;
}

export const seriesData: Series[] = [
  {
    id: 6,
    title: 'The Crown',
    image: require('../../../../assets/images/mawla-mawli.jpg'),
    production: 'Netflix Original',
    seasons: 6,
    episodes: 60,
    stackedImages: [
      "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/UV9SJ1YqAW/8hccdyju_expires_30_days.png",
      "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/UV9SJ1YqAW/axy1kzdt_expires_30_days.png",
      "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/UV9SJ1YqAW/r8avs6pi_expires_30_days.png"
    ]
  },
  {
    id: 7,
    title: 'Stranger Things',
    image: require('../../../../assets/images/kan-chhungkua-poster.jpg'),
    production: 'Netflix Original',
    seasons: 4,
    episodes: 34,
    stackedImages: [
      "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/UV9SJ1YqAW/3p4yuyru_expires_30_days.png",
      "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/UV9SJ1YqAW/uml5ier8_expires_30_days.png",
      "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/UV9SJ1YqAW/h7klgx72_expires_30_days.png"
    ]
  },
  {
    id: 8,
    title: 'Breaking Bad',
    image: require('../../../../assets/images/ambush.png'),
    production: 'AMC',
    seasons: 5,
    episodes: 62,
    stackedImages: [
      "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/UV9SJ1YqAW/u53477g2_expires_30_days.png",
      "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/UV9SJ1YqAW/enyd5dtx_expires_30_days.png",
      "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/UV9SJ1YqAW/h3yqeyeh_expires_30_days.png"
    ]
  },
  {
    id: 9,
    title: 'Game of Thrones',
    image: require('../../../../assets/images/saii.jpg'),
    production: 'HBO',
    seasons: 8,
    episodes: 73,
    stackedImages: [
      "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/UV9SJ1YqAW/53adfivh_expires_30_days.png",
      "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/UV9SJ1YqAW/lkuc2816_expires_30_days.png",
      "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/UV9SJ1YqAW/85jdfxq2_expires_30_days.png"
    ]
  },
  {
    id: 10,
    title: 'The Office',
    image: require('../../../../assets/images/vohbik.jpg'),
    production: 'NBC',
    seasons: 9,
    episodes: 201,
    stackedImages: [
      "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/UV9SJ1YqAW/8hccdyju_expires_30_days.png",
      "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/UV9SJ1YqAW/axy1kzdt_expires_30_days.png",
      "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/UV9SJ1YqAW/r8avs6pi_expires_30_days.png"
    ]
  }
];

export const getSeriesById = (id: number): Series | undefined => {
  return seriesData.find(series => series.id === id);
};

export interface Movie {
  id: number;
  title: string;
  image: any;
  production?: string;
  stackedImages?: string[];
}

export const moviesData: Movie[] = [
  {
    id: 1,
    title: 'Mawli & Mawla',
    image: require('../../../../assets/images/mawla-mawli.jpg'),
    production: 'SHOT ON vivo X200 Pro',
    stackedImages: [
      "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/UV9SJ1YqAW/8hccdyju_expires_30_days.png",
      "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/UV9SJ1YqAW/axy1kzdt_expires_30_days.png",
      "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/UV9SJ1YqAW/r8avs6pi_expires_30_days.png",
      "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/UV9SJ1YqAW/jjzrp4ls_expires_30_days.png",
      "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/UV9SJ1YqAW/7qxufhra_expires_30_days.png"
    ]
  },
  {
    id: 2,
    title: 'Amawii Chronicles',
    image: require('../../../../assets/images/amawii.jpg'),
    production: 'SHOT ON vivo X200 Pro',
    stackedImages: [
      "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/UV9SJ1YqAW/3p4yuyru_expires_30_days.png",
      "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/UV9SJ1YqAW/uml5ier8_expires_30_days.png",
      "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/UV9SJ1YqAW/h7klgx72_expires_30_days.png",
      "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/UV9SJ1YqAW/1nj6yrw7_expires_30_days.png",
      "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/UV9SJ1YqAW/2uuplbto_expires_30_days.png"
    ]
  },
  {
    id: 3,
    title: 'Vohbik\'s Journey',
    image: require('../../../../assets/images/vohbik.jpg'),
    production: 'SHOT ON vivo X200 Pro',
    stackedImages: [
      "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/UV9SJ1YqAW/u53477g2_expires_30_days.png",
      "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/UV9SJ1YqAW/enyd5dtx_expires_30_days.png",
      "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/UV9SJ1YqAW/h3yqeyeh_expires_30_days.png",
      "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/UV9SJ1YqAW/ebkhy85n_expires_30_days.png",
      "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/UV9SJ1YqAW/nnfix452_expires_30_days.png"
    ]
  },
  {
    id: 4,
    title: 'Saii\'s Story',
    image: require('../../../../assets/images/saii.jpg'),
    production: 'SHOT ON vivo X200 Pro',
    stackedImages: [
      "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/UV9SJ1YqAW/53adfivh_expires_30_days.png",
      "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/UV9SJ1YqAW/lkuc2816_expires_30_days.png",
      "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/UV9SJ1YqAW/85jdfxq2_expires_30_days.png",
      "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/UV9SJ1YqAW/vfhgfivv_expires_30_days.png",
      "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/UV9SJ1YqAW/tau4sphu_expires_30_days.png"
    ]
  },
  {
    id: 5,
    title: 'Ambush Action',
    image: require('../../../../assets/images/ambush.png'),
    production: 'SHOT ON vivo X200 Pro',
    stackedImages: [
      "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/UV9SJ1YqAW/8hccdyju_expires_30_days.png",
      "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/UV9SJ1YqAW/axy1kzdt_expires_30_days.png",
      "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/UV9SJ1YqAW/r8avs6pi_expires_30_days.png",
      "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/UV9SJ1YqAW/jjzrp4ls_expires_30_days.png",
      "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/UV9SJ1YqAW/7qxufhra_expires_30_days.png"
    ]
  }
];

export const getMovieById = (id: number): Movie | undefined => {
  return moviesData.find(movie => movie.id === id);
};

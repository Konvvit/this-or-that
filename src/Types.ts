export interface Anime {
  title: string;
  images: {
    jpg: {
      large_image_url: string;
    };
  };
  genres: Genre[];
}

export interface Genre {
  name: string;
}

export interface Choices {
  anime1: Anime;
  anime2: Anime;
}



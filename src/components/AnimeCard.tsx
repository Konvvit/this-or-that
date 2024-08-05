// AnimeCard.tsx
import React from 'react';

interface Anime {
  title: string;
  images: {
    jpg: {
      large_image_url: string;
    };
  };
  genres: Array<{
    name: string;
  }>;
}

interface AnimeCardProps {
  anime: Anime;
  onClick: () => void;
}

const AnimeCard: React.FC<AnimeCardProps> = ({ anime, onClick }) => {
  return (
    <div
      className="flex flex-col justify-start items-start w-96 md:w-64 h-96 bg-white rounded-2xl shadow-lg transition-transform duration-300 ease-in-out transform hover:scale-105 hover:shadow-xl hover:-translate-y-1 hover:rotate-2 hover:skew-y-1 cursor-pointer"
      onClick={onClick}
    >
      <img
        src={anime.images?.jpg?.large_image_url}
        className="w-full h-64 object-cover rounded-t-2xl"
        alt={`${anime.title} logo`}
        style={{ height: '240px', objectFit: 'cover' }} // Fixed height with object-fit
      />
      <div className="flex flex-col justify-between p-5 h-full">
        <h1 className="text-lg font-bold text-gray-800">{anime.title}</h1>
        <h2 className="text-md font-medium text-gray-600">
          {anime.genres ? anime.genres.map(genre => genre.name).join(', ') : 'Unknown Genre'}
        </h2>
      </div>
    </div>
  );
};

export default AnimeCard;




import { Star, Share2, Heart, Bookmark } from 'lucide-react';
import { useAppStore } from '@/store';

const AnimeHeader = () => {
  const { animeInfo } = useAppStore();

  if (!animeInfo) return null;

  return (
    <div className="bg-gradient-to-b from-dark-card/50 to-transparent py-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex flex-col md:flex-row gap-6">
          {/* Poster */}
          <div className="w-full md:w-64 flex-shrink-0">
            <div className="aspect-[2/3] rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={animeInfo.poster}
                alt={animeInfo.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Info */}
          <div className="flex-1">
            <h1 className="text-3xl md:text-4xl font-display font-bold text-white mb-2">
              {animeInfo.title}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-4 mb-4">
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`w-5 h-5 ${
                      star <= Math.round(animeInfo.rating / 2)
                        ? 'text-energy-yellow fill-energy-yellow'
                        : 'text-gray-600'
                    }`}
                  />
                ))}
              </div>
              <span className="text-2xl font-bold text-energy-yellow">{animeInfo.rating.toFixed(1)}</span>
              <span className="text-sm text-gray-400">({animeInfo.ratingCount}人评价)</span>
            </div>

            {/* Meta Info */}
            <div className="flex flex-wrap gap-2 mb-4">
              {animeInfo.genre.map((g) => (
                <span key={g} className="tag">{g}</span>
              ))}
            </div>

            <div className="space-y-2 text-sm text-gray-300 mb-6">
              <p><span className="text-gray-500">导演：</span>{animeInfo.director}</p>
              <p><span className="text-gray-500">编剧：</span>{animeInfo.screenwriter}</p>
              <p><span className="text-gray-500">地区：</span>{animeInfo.region}</p>
              <p><span className="text-gray-500">语言：</span>{animeInfo.language}</p>
              <p><span className="text-gray-500">首播：</span>{animeInfo.releaseDate}</p>
              <p><span className="text-gray-500">集数：</span>{animeInfo.episodes}集 / 每集{animeInfo.episodeDuration}分钟</p>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <button className="flex items-center gap-2 px-4 py-2 bg-neon-blue/20 text-neon-blue rounded-lg hover:bg-neon-blue/30 transition-colors">
                <Heart className="w-4 h-4" />
                想看
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-dark-bg/50 text-gray-300 rounded-lg hover:bg-dark-bg transition-colors">
                <Bookmark className="w-4 h-4" />
                收藏
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-dark-bg/50 text-gray-300 rounded-lg hover:bg-dark-bg transition-colors">
                <Share2 className="w-4 h-4" />
                分享
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnimeHeader;

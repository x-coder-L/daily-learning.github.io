import { Play, Clock, ChevronRight } from 'lucide-react';
import { useAppStore } from '@/store';

const EpisodeList = () => {
  const { episodes, animeInfo } = useAppStore();

  if (!animeInfo) return null;

  // 如果没有实际剧集，显示模拟数据
  const displayEpisodes = episodes.length > 0 ? episodes : [
    { id: '1', number: 1, title: '觉醒：钢铁之心', thumbnail: '', duration: 24 },
    { id: '2', number: 2, title: '追逐：霓虹都市', thumbnail: '', duration: 24 },
    { id: '3', number: 3, title: '对决：悬崖边缘', thumbnail: '', duration: 24 },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-display font-bold text-white">分集列表</h2>
        <button className="text-sm text-neon-blue hover:underline flex items-center gap-1">
          查看全部
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {displayEpisodes.map((episode) => (
          <div
            key={episode.id}
            className="glass-card group cursor-pointer overflow-hidden"
          >
            {/* Thumbnail */}
            <div className="relative aspect-video bg-gradient-to-br from-dark-bg to-dark-card overflow-hidden">
              {episode.thumbnail ? (
                <img
                  src={episode.thumbnail}
                  alt={episode.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-neon-blue/20 flex items-center justify-center group-hover:bg-neon-blue/30 transition-colors">
                    <Play className="w-8 h-8 text-neon-blue ml-1" />
                  </div>
                </div>
              )}
              
              {/* Duration Badge */}
              <div className="absolute bottom-2 right-2 px-2 py-1 rounded bg-black/70 text-xs text-white flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {episode.duration}分钟
              </div>

              {/* Episode Number */}
              <div className="absolute top-2 left-2 px-2 py-1 rounded bg-neon-blue/80 text-xs text-white font-medium">
                第{episode.number}集
              </div>

              {/* Play Overlay */}
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-neon-blue flex items-center justify-center transform scale-75 group-hover:scale-100 transition-transform">
                  <Play className="w-8 h-8 text-white ml-1" />
                </div>
              </div>
            </div>

            {/* Info */}
            <div className="p-4">
              <h3 className="font-medium text-white group-hover:text-neon-blue transition-colors line-clamp-1">
                {episode.title}
              </h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EpisodeList;

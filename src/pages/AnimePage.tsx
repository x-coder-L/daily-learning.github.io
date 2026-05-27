import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, BookOpen, Users, PlaySquare } from 'lucide-react';
import AnimeHeader from '@/components/anime/AnimeHeader';
import CharacterGrid from '@/components/anime/CharacterGrid';
import EpisodeList from '@/components/anime/EpisodeList';
import { useAppStore } from '@/store';

const AnimePage = () => {
  const { animeInfo, currentStory } = useAppStore();

  useEffect(() => {
    // 如果没有动漫信息，返回工作台
    if (!animeInfo) {
      window.location.href = '/';
    }
  }, [animeInfo]);

  if (!animeInfo) return null;

  return (
    <div className="min-h-screen pb-20">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 glass-card border-b border-dark-border/50 rounded-none">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <button 
            onClick={() => window.location.href = '/'}
            className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>返回创作</span>
          </button>
          
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-400">AI汽车动漫生成平台</span>
          </div>
        </div>
      </nav>

      {/* Header Section */}
      <AnimeHeader />

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-8 space-y-12">
        {/* Synopsis Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="flex items-center gap-2 mb-4">
            <BookOpen className="w-5 h-5 text-neon-blue" />
            <h2 className="text-xl font-display font-bold text-white">剧情简介</h2>
          </div>
          <div className="glass-card p-6">
            <p className="text-gray-300 leading-relaxed">
              {animeInfo.summary}
            </p>
            {currentStory && (
              <div className="mt-4 pt-4 border-t border-dark-border">
                <h3 className="text-sm font-medium text-gray-400 mb-2">故事类型</h3>
                <div className="flex flex-wrap gap-2">
                  {currentStory.genre.split('/').map((genre) => (
                    <span key={genre} className="tag">{genre}</span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </motion.section>

        {/* Characters Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-center gap-2 mb-4">
            <Users className="w-5 h-5 text-neon-blue" />
            <h2 className="text-xl font-display font-bold text-white">主演车辆</h2>
            <span className="tag">{animeInfo.characters.length}</span>
          </div>
          <CharacterGrid />
        </motion.section>

        {/* Episodes Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="flex items-center gap-2 mb-4">
            <PlaySquare className="w-5 h-5 text-neon-blue" />
            <h2 className="text-xl font-display font-bold text-white">观看动画</h2>
          </div>
          <EpisodeList />
        </motion.section>

        {/* Production Info */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-card p-6"
        >
          <h2 className="text-lg font-display font-bold text-white mb-4">制作信息</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div>
              <span className="text-gray-500 block mb-1">导演</span>
              <span className="text-gray-300">{animeInfo.director}</span>
            </div>
            <div>
              <span className="text-gray-500 block mb-1">编剧</span>
              <span className="text-gray-300">{animeInfo.screenwriter}</span>
            </div>
            <div>
              <span className="text-gray-500 block mb-1">地区</span>
              <span className="text-gray-300">{animeInfo.region}</span>
            </div>
            <div>
              <span className="text-gray-500 block mb-1">语言</span>
              <span className="text-gray-300">{animeInfo.language}</span>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-dark-border text-center">
            <p className="text-xs text-gray-500">
              本作品由 AI汽车动漫生成平台 自动创作生成
            </p>
          </div>
        </motion.section>
      </main>
    </div>
  );
};

export default AnimePage;

import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Zap, Car, Film, ChevronRight } from 'lucide-react';
import StoryInput from '@/components/storyboard/StoryInput';
import SceneTimeline from '@/components/storyboard/SceneTimeline';
import CharacterForm from '@/components/character/CharacterForm';
import CharacterList from '@/components/character/CharacterList';
import VideoGenerator from '@/components/video/VideoGenerator';
import Button from '@/components/common/Button';
import { useAppStore } from '@/store';

const Workspace = () => {
  const { 
    currentStory, 
    characters, 
    videoSegments, 
    setAnimeInfo,
    reset 
  } = useAppStore();

  const handleCreateAnimePage = () => {
    if (!currentStory) return;

    // 创建动漫主页信息
    setAnimeInfo({
      id: Date.now().toString(),
      title: currentStory.title,
      poster: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=600&h=900&fit=crop',
      rating: 8.5,
      ratingCount: 1234,
      director: 'AI导演',
      screenwriter: 'AI编剧',
      genre: currentStory.genre.split('/'),
      region: '中国',
      language: '汉语普通话',
      releaseDate: new Date().toISOString().split('T')[0],
      episodes: 1,
      episodeDuration: Math.round(currentStory.totalDuration / 60),
      summary: currentStory.summary,
      characters: characters,
    });

    // 跳转到动漫主页
    window.location.href = '/anime/1';
  };

  const canCreateAnime = currentStory && characters.length > 0 && videoSegments.every(v => v.status === 'completed');

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <header className="sticky top-0 z-50 glass-card border-b border-dark-border/50 rounded-none">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-neon-blue to-neon-purple flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="font-display font-bold text-xl text-white">AutoAnime</h1>
              <p className="text-xs text-gray-400">AI汽车动漫生成平台</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            {canCreateAnime && (
              <Button 
                onClick={handleCreateAnimePage}
                leftIcon={<Film className="w-4 h-4" />}
                rightIcon={<ChevronRight className="w-4 h-4" />}
              >
                生成动漫主页
              </Button>
            )}
            <button 
              onClick={reset}
              className="text-sm text-gray-400 hover:text-white transition-colors"
            >
              重置
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Progress Steps */}
        <div className="flex items-center justify-center mb-12">
          <div className="flex items-center gap-4">
            <StepIndicator 
              number={1} 
              label="创作故事" 
              isActive={!currentStory}
              isComplete={!!currentStory}
            />
            <div className={`w-16 h-0.5 ${currentStory ? 'bg-neon-blue' : 'bg-dark-border'}`} />
            <StepIndicator 
              number={2} 
              label="设计角色" 
              isActive={!!currentStory && characters.length === 0}
              isComplete={characters.length > 0}
            />
            <div className={`w-16 h-0.5 ${characters.length > 0 ? 'bg-neon-blue' : 'bg-dark-border'}`} />
            <StepIndicator 
              number={3} 
              label="生成视频" 
              isActive={characters.length > 0 && videoSegments.length === 0}
              isComplete={videoSegments.some(v => v.status === 'completed')}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column */}
          <div className="space-y-8">
            {/* Story Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <StoryInput />
            </motion.div>

            {currentStory && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <SceneTimeline />
              </motion.div>
            )}
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            {/* Character Section */}
            {currentStory && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <CharacterForm />
              </motion.div>
            )}

            {characters.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <div className="glass-card p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <Car className="w-5 h-5 text-neon-blue" />
                    <h3 className="font-bold text-white">已创建角色</h3>
                    <span className="tag">{characters.length}</span>
                  </div>
                  <CharacterList />
                </div>
              </motion.div>
            )}

            {/* Video Section */}
            {characters.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <VideoGenerator />
              </motion.div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

// Step Indicator Component
const StepIndicator = ({ 
  number, 
  label, 
  isActive, 
  isComplete 
}: { 
  number: number; 
  label: string; 
  isActive: boolean;
  isComplete: boolean;
}) => {
  return (
    <div className="flex flex-col items-center gap-2">
      <div 
        className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all duration-300 ${
          isComplete 
            ? 'bg-neon-blue text-white' 
            : isActive 
              ? 'bg-neon-blue/20 text-neon-blue border-2 border-neon-blue' 
              : 'bg-dark-card text-gray-500 border-2 border-dark-border'
        }`}
      >
        {isComplete ? '✓' : number}
      </div>
      <span className={`text-xs transition-colors duration-300 ${
        isActive || isComplete ? 'text-white' : 'text-gray-500'
      }`}>
        {label}
      </span>
    </div>
  );
};

export default Workspace;

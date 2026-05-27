import { useState } from 'react';
import { Film, Play, Settings, CheckCircle, AlertCircle } from 'lucide-react';
import Button from '@/components/common/Button';
import Card from '@/components/common/Card';
import ProgressBar from '@/components/common/ProgressBar';
import { useAppStore } from '@/store';
import type { VideoResolution, AnimeStyle } from '@/types';

const VideoGenerator = () => {
  const { 
    currentStory, 
    videoSegments, 
    isGeneratingVideo, 
    generationProgress, 
    generateVideo 
  } = useAppStore();

  const [settings, setSettings] = useState({
    resolution: '1080p' as VideoResolution,
    style: 'transformers' as AnimeStyle,
  });

  const styles: { value: AnimeStyle; label: string; description: string }[] = [
    { value: 'transformers', label: '变形金刚风格', description: '机械感强烈的科幻风格' },
    { value: 'cars', label: '汽车总动员风格', description: '活泼可爱的卡通风格' },
    { value: 'custom', label: '自定义风格', description: '基于场景描述自动生成' },
  ];

  const handleGenerate = async () => {
    await generateVideo();
  };

  if (!currentStory) {
    return (
      <Card className="p-8 text-center" neon>
        <Film className="w-16 h-16 mx-auto mb-4 text-gray-600" />
        <h3 className="text-lg font-bold text-white mb-2">准备生成视频</h3>
        <p className="text-gray-400">请先创建分镜脚本，然后可以生成动画视频</p>
      </Card>
    );
  }

  return (
    <Card className="p-6" neon>
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-neon-purple to-neon-pink flex items-center justify-center">
          <Film className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="text-xl font-display font-bold text-white">生成动画视频</h2>
          <p className="text-sm text-gray-400">基于分镜脚本生成动画片段</p>
        </div>
      </div>

      {/* Settings */}
      <div className="space-y-4 mb-6">
        <div>
          <label className="flex items-center gap-2 text-sm text-gray-400 mb-2">
            <Settings className="w-4 h-4" />
            视频设置
          </label>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-gray-500 mb-1">分辨率</label>
              <select
                value={settings.resolution}
                onChange={(e) => setSettings(prev => ({ ...prev, resolution: e.target.value as VideoResolution }))}
                className="input-field"
                disabled={isGeneratingVideo}
              >
                <option value="720p">720p HD</option>
                <option value="1080p">1080p Full HD</option>
              </select>
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">动画风格</label>
              <select
                value={settings.style}
                onChange={(e) => setSettings(prev => ({ ...prev, style: e.target.value as AnimeStyle }))}
                className="input-field"
                disabled={isGeneratingVideo}
              >
                {styles.map(style => (
                  <option key={style.value} value={style.value}>{style.label}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Style Description */}
        <div className="p-3 rounded-lg bg-dark-bg/50">
          <p className="text-xs text-gray-400">
            {styles.find(s => s.value === settings.style)?.description}
          </p>
        </div>
      </div>

      {/* Progress */}
      {videoSegments.length > 0 && (
        <div className="space-y-3 mb-6">
          <h3 className="text-sm font-medium text-white">生成进度</h3>
          <ProgressBar 
            progress={generationProgress} 
            label="总体进度" 
            showPercentage 
          />
          
          <div className="space-y-2 mt-4">
            {videoSegments.map((segment, index) => (
              <div 
                key={segment.id}
                className="flex items-center justify-between p-3 rounded-lg bg-dark-bg/30"
              >
                <div className="flex items-center gap-3">
                  <span className="text-xs text-gray-500 w-8">#{index + 1}</span>
                  <span className="text-sm text-gray-300">
                    场景 {currentStory.scenes[index]?.sequence}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  {segment.status === 'completed' && (
                    <CheckCircle className="w-4 h-4 text-green-400" />
                  )}
                  {segment.status === 'failed' && (
                    <AlertCircle className="w-4 h-4 text-red-400" />
                  )}
                  {segment.status === 'generating' && (
                    <div className="w-4 h-4 border-2 border-neon-blue border-t-transparent rounded-full animate-spin" />
                  )}
                  <span className={`text-xs ${
                    segment.status === 'completed' ? 'text-green-400' :
                    segment.status === 'failed' ? 'text-red-400' :
                    segment.status === 'generating' ? 'text-neon-blue' :
                    'text-gray-500'
                  }`}>
                    {segment.status === 'completed' ? '完成' :
                     segment.status === 'failed' ? '失败' :
                     segment.status === 'generating' ? `${segment.progress}%` :
                     '等待中'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Generate Button */}
      <Button
        onClick={handleGenerate}
        isLoading={isGeneratingVideo}
        leftIcon={<Play className="w-5 h-5" />}
        className="w-full"
        size="lg"
        disabled={isGeneratingVideo}
      >
        {isGeneratingVideo ? '生成中...' : '开始生成视频'}
      </Button>

      {/* Total Duration */}
      <div className="mt-4 text-center">
        <p className="text-sm text-gray-400">
          预计生成 {currentStory.scenes.length} 个视频片段，总时长约 {currentStory.totalDuration} 秒
        </p>
      </div>
    </Card>
  );
};

export default VideoGenerator;

import { useState } from 'react';
import { Sparkles, Wand2 } from 'lucide-react';
import Button from '@/components/common/Button';
import Card from '@/components/common/Card';
import { useAppStore } from '@/store';

const StoryInput = () => {
  const [prompt, setPrompt] = useState('');
  const { generateScript, isGeneratingScript } = useAppStore();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;
    
    await generateScript(prompt);
  };

  const examplePrompts = [
    '一辆红色跑车在未来都市中与邪恶势力展开追逐战',
    '一群汽车在沙漠中进行生死竞速，争夺传说中的能量核心',
    '一辆老式卡车带领年轻赛车手们拯救被污染的赛车星球',
  ];

  return (
    <Card className="p-6 md:p-8" neon>
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-neon-blue to-neon-purple flex items-center justify-center">
          <Sparkles className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="text-xl font-display font-bold text-white">创作你的汽车动漫故事</h2>
          <p className="text-sm text-gray-400">输入故事主题，AI将为你生成分镜脚本</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="relative">
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="描述你想要创作的汽车动漫故事...例如：一辆拥有特殊能力的跑车在未来都市中与邪恶势力对抗..."
            className="input-field min-h-[120px] resize-none"
            disabled={isGeneratingScript}
          />
          <div className="absolute bottom-3 right-3 text-xs text-gray-500">
            {prompt.length} 字
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <span className="text-sm text-gray-400">灵感提示：</span>
          {examplePrompts.map((example, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setPrompt(example)}
              className="text-xs px-3 py-1 rounded-full bg-dark-bg/50 text-gray-400 hover:text-neon-blue hover:bg-neon-blue/10 transition-colors"
              disabled={isGeneratingScript}
            >
              {example.length > 15 ? example.slice(0, 15) + '...' : example}
            </button>
          ))}
        </div>

        <Button
          type="submit"
          isLoading={isGeneratingScript}
          leftIcon={<Wand2 className="w-5 h-5" />}
          className="w-full"
          size="lg"
        >
          {isGeneratingScript ? '正在生成脚本...' : '生成分镜脚本'}
        </Button>
      </form>
    </Card>
  );
};

export default StoryInput;

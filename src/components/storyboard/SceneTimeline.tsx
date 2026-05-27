import { useState } from 'react';
import { Clock, MapPin, Users, Camera, MessageSquare, Zap, ChevronDown, ChevronUp, Edit2 } from 'lucide-react';
import Card from '@/components/common/Card';
import Button from '@/components/common/Button';
import { useAppStore } from '@/store';
import type { StoryboardScene } from '@/types';

const SceneCard = ({ scene, isExpanded, onToggle }: { 
  scene: StoryboardScene; 
  isExpanded: boolean;
  onToggle: () => void;
}) => {
  return (
    <div className="relative pl-8 pb-8 last:pb-0">
      {/* Timeline dot and line */}
      <div className="timeline-dot top-0" />
      {isExpanded && <div className="timeline-line" />}
      
      <Card 
        className={`p-4 transition-all duration-300 ${isExpanded ? 'border-neon-blue/50' : ''}`}
        onClick={onToggle}
        hover={false}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-display text-neon-blue">场景 {scene.sequence}</span>
              <h3 className="font-bold text-white">{scene.title}</h3>
            </div>
            <p className="text-sm text-gray-400 line-clamp-2">{scene.description}</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="tag">{scene.duration}秒</span>
            <button className="p-1 hover:bg-white/5 rounded">
              {isExpanded ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
            </button>
          </div>
        </div>

        {isExpanded && (
          <div className="mt-4 pt-4 border-t border-dark-border space-y-3 animate-in">
            <div className="grid grid-cols-2 gap-3">
              <div className="flex items-center gap-2 text-sm">
                <MapPin className="w-4 h-4 text-neon-purple" />
                <span className="text-gray-300">{scene.location}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Clock className="w-4 h-4 text-neon-purple" />
                <span className="text-gray-300">{scene.timeOfDay}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Camera className="w-4 h-4 text-neon-purple" />
                <span className="text-gray-300">{scene.cameraAngle}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Users className="w-4 h-4 text-neon-purple" />
                <span className="text-gray-300">{scene.characters.join(', ')}</span>
              </div>
            </div>

            {scene.dialogue && (
              <div className="flex items-start gap-2 text-sm bg-dark-bg/50 p-3 rounded-lg">
                <MessageSquare className="w-4 h-4 text-energy-orange mt-0.5" />
                <span className="text-gray-300 italic">"{scene.dialogue}"</span>
              </div>
            )}

            {scene.action && (
              <div className="flex items-start gap-2 text-sm">
                <Zap className="w-4 h-4 text-energy-yellow mt-0.5" />
                <span className="text-gray-300">{scene.action}</span>
              </div>
            )}

            <div className="flex justify-end pt-2">
              <Button variant="ghost" size="sm" leftIcon={<Edit2 className="w-4 h-4" />}>
                编辑场景
              </Button>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
};

const SceneTimeline = () => {
  const { currentStory } = useAppStore();
  const [expandedScene, setExpandedScene] = useState<string | null>(null);

  if (!currentStory) return null;

  return (
    <Card className="p-6" neon>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-display font-bold text-white">{currentStory.title}</h2>
          <p className="text-sm text-gray-400 mt-1">{currentStory.summary}</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="tag">{currentStory.genre}</span>
          <span className="tag">
            <Clock className="w-3 h-3 inline mr-1" />
            {currentStory.totalDuration}秒
          </span>
        </div>
      </div>

      <div className="space-y-0">
        {currentStory.scenes.map((scene) => (
          <SceneCard
            key={scene.id}
            scene={scene}
            isExpanded={expandedScene === scene.id}
            onToggle={() => setExpandedScene(expandedScene === scene.id ? null : scene.id)}
          />
        ))}
      </div>
    </Card>
  );
};

export default SceneTimeline;

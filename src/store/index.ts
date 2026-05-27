import { create } from 'zustand';
import type { 
  Storyboard, 
  CarCharacter, 
  VideoSegment, 
  AnimeInfo, 
  Episode,
  AppState 
} from '@/types';

const initialState = {
  currentStory: null as Storyboard | null,
  characters: [] as CarCharacter[],
  videoSegments: [] as VideoSegment[],
  animeInfo: null as AnimeInfo | null,
  episodes: [] as Episode[],
  isGeneratingScript: false,
  isGeneratingVideo: false,
  generationProgress: 0,
};

export const useAppStore = create<AppState>((set, get) => ({
  ...initialState,

  generateScript: async (prompt: string) => {
    set({ isGeneratingScript: true });
    
    try {
      // 模拟API调用生成脚本
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const mockStory: Storyboard = {
        id: Date.now().toString(),
        title: '极速传说：钢铁之翼',
        summary: '在未来的赛车世界，一辆拥有特殊能力的跑车必须阻止邪恶势力的阴谋，拯救整个赛车界。',
        genre: '动作/科幻/冒险',
        scenes: [
          {
            id: '1',
            sequence: 1,
            title: '开场：城市追逐',
            description: '霓虹闪烁的未来都市，主角红色跑车在街道上飞驰',
            dialogue: '我不会让你们得逞的！',
            action: '高速漂移，躲避障碍物',
            cameraAngle: '跟拍镜头',
            duration: 5,
            characters: ['烈焰'],
            location: '未来都市街道',
            timeOfDay: '夜晚',
          },
          {
            id: '2',
            sequence: 2,
            title: '对决：悬崖边缘',
            description: '主角与反派在悬崖边的赛道上展开生死对决',
            dialogue: '你以为你能赢吗？太天真了！',
            action: '激烈碰撞，火花四溅',
            cameraAngle: '俯拍全景',
            duration: 8,
            characters: ['烈焰', '暗影'],
            location: '悬崖赛道',
            timeOfDay: '黄昏',
          },
          {
            id: '3',
            sequence: 3,
            title: '胜利：终点线',
            description: '主角冲过终点线，获得最终胜利',
            dialogue: '这就是速度的真谛！',
            action: '冲线庆祝，观众欢呼',
            cameraAngle: '正面特写',
            duration: 5,
            characters: ['烈焰'],
            location: '赛车场',
            timeOfDay: '夜晚',
          },
        ],
        totalDuration: 18,
        createdAt: new Date(),
      };
      
      set({ currentStory: mockStory });
    } catch (error) {
      console.error('生成脚本失败:', error);
    } finally {
      set({ isGeneratingScript: false });
    }
  },

  updateStory: (story: Storyboard) => {
    set({ currentStory: story });
  },

  addCharacter: (character: CarCharacter) => {
    set(state => ({ 
      characters: [...state.characters, character] 
    }));
  },

  updateCharacter: (id: string, updates: Partial<CarCharacter>) => {
    set(state => ({
      characters: state.characters.map(char => 
        char.id === id ? { ...char, ...updates } : char
      )
    }));
  },

  removeCharacter: (id: string) => {
    set(state => ({
      characters: state.characters.filter(char => char.id !== id)
    }));
  },

  generateVideo: async () => {
    set({ isGeneratingVideo: true, generationProgress: 0 });
    
    try {
      const { currentStory } = get();
      if (!currentStory) return;

      // 初始化视频片段
      const segments: VideoSegment[] = currentStory.scenes.map(scene => ({
        id: scene.id,
        sceneId: scene.id,
        duration: scene.duration,
        status: 'pending',
        progress: 0,
      }));
      
      set({ videoSegments: segments });

      // 模拟逐个生成视频
      for (let i = 0; i < segments.length; i++) {
        set(state => ({
          videoSegments: state.videoSegments.map((seg, idx) => 
            idx === i ? { ...seg, status: 'generating' } : seg
          )
        }));

        // 模拟生成过程
        for (let progress = 0; progress <= 100; progress += 20) {
          await new Promise(resolve => setTimeout(resolve, 300));
          set(state => ({
            videoSegments: state.videoSegments.map((seg, idx) => 
              idx === i ? { ...seg, progress } : seg
            ),
            generationProgress: ((i * 100) + progress) / segments.length,
          }));
        }

        set(state => ({
          videoSegments: state.videoSegments.map((seg, idx) => 
            idx === i ? { 
              ...seg, 
              status: 'completed',
              url: `/videos/scene_${i + 1}.mp4`,
              progress: 100 
            } : seg
          )
        }));
      }

      set({ generationProgress: 100 });
    } catch (error) {
      console.error('生成视频失败:', error);
    } finally {
      set({ isGeneratingVideo: false });
    }
  },

  updateVideoSegment: (id: string, updates: Partial<VideoSegment>) => {
    set(state => ({
      videoSegments: state.videoSegments.map(seg => 
        seg.id === id ? { ...seg, ...updates } : seg
      )
    }));
  },

  setAnimeInfo: (info: AnimeInfo) => {
    set({ animeInfo: info });
  },

  addEpisode: (episode: Episode) => {
    set(state => ({ 
      episodes: [...state.episodes, episode] 
    }));
  },

  reset: () => {
    set(initialState);
  },
}));

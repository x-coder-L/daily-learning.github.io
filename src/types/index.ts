// 分镜脚本相关类型
export interface StoryboardScene {
  id: string;
  sequence: number;
  title: string;
  description: string;
  dialogue: string;
  action: string;
  cameraAngle: string;
  duration: number;
  characters: string[];
  location: string;
  timeOfDay: string;
}

export interface Storyboard {
  id: string;
  title: string;
  summary: string;
  genre: string;
  scenes: StoryboardScene[];
  totalDuration: number;
  createdAt: Date;
}

// 角色相关类型
export type CharacterRole = 'protagonist' | 'antagonist' | 'supporting';

export interface CarCharacter {
  id: string;
  name: string;
  realCarImage?: string;
  animeImage?: string;
  personality: string;
  abilities: string[];
  role: CharacterRole;
  vehicleType: string;
  color: string;
  description: string;
}

// 视频生成相关类型
export type VideoResolution = '720p' | '1080p';
export type AnimeStyle = 'transformers' | 'cars' | 'custom';
export type VideoStatus = 'pending' | 'generating' | 'completed' | 'failed';

export interface VideoGenerationParams {
  prompt: string;
  negativePrompt?: string;
  duration: number;
  resolution: VideoResolution;
  style: AnimeStyle;
}

export interface VideoSegment {
  id: string;
  sceneId: string;
  url?: string;
  duration: number;
  status: VideoStatus;
  progress: number;
  error?: string;
}

// 动漫主页相关类型
export interface AnimeInfo {
  id: string;
  title: string;
  poster: string;
  rating: number;
  ratingCount: number;
  director: string;
  screenwriter: string;
  genre: string[];
  region: string;
  language: string;
  releaseDate: string;
  episodes: number;
  episodeDuration: number;
  summary: string;
  characters: CarCharacter[];
}

export interface Episode {
  id: string;
  number: number;
  title: string;
  thumbnail: string;
  duration: number;
  videoUrl?: string;
}

// API相关类型
export interface ArkConfig {
  baseURL: string;
  apiKey: string;
  modelId: string;
}

export interface SeedDanceMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export interface SeedDanceRequest {
  model: string;
  messages: SeedDanceMessage[];
  temperature?: number;
  max_tokens?: number;
}

export interface SeedDanceResponse {
  id: string;
  choices: {
    message: SeedDanceMessage;
    finish_reason: string;
  }[];
}

// 应用状态类型
export interface AppState {
  // 创作状态
  currentStory: Storyboard | null;
  characters: CarCharacter[];
  videoSegments: VideoSegment[];
  animeInfo: AnimeInfo | null;
  episodes: Episode[];
  
  // 生成状态
  isGeneratingScript: boolean;
  isGeneratingVideo: boolean;
  generationProgress: number;
  
  // 动作
  generateScript: (prompt: string) => Promise<void>;
  updateStory: (story: Storyboard) => void;
  addCharacter: (character: CarCharacter) => void;
  updateCharacter: (id: string, updates: Partial<CarCharacter>) => void;
  removeCharacter: (id: string) => void;
  generateVideo: () => Promise<void>;
  updateVideoSegment: (id: string, updates: Partial<VideoSegment>) => void;
  setAnimeInfo: (info: AnimeInfo) => void;
  addEpisode: (episode: Episode) => void;
  reset: () => void;
}

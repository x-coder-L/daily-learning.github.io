# AI汽车动漫生成平台 - 技术架构文档

## 1. 架构设计

```mermaid
graph TB
    subgraph Frontend["前端层 - React + TypeScript"]
        A[创作工作台页面]
        B[动漫主页]
        C[视频播放器组件]
        D[状态管理 Zustand]
    end
    
    subgraph Services["服务层"]
        E[分镜脚本生成服务]
        F[角色生成服务]
        G[视频生成服务]
        H[视频拼接服务]
    end
    
    subgraph External["外部服务"]
        I[SeedDance2.0 API]
        J[火山方舟平台]
    end
    
    A --> E
    A --> F
    A --> G
    G --> I
    I --> J
    G --> H
    H --> C
    B --> C
```

## 2. 技术栈

- **前端框架**：React 18 + TypeScript
- **构建工具**：Vite 5
- **样式方案**：Tailwind CSS 3
- **状态管理**：Zustand
- **路由**：React Router DOM
- **图标库**：Lucide React
- **视频处理**：FFmpeg.js
- **HTTP客户端**：Axios

## 3. 路由定义

| 路由 | 用途 |
|------|------|
| / | 首页/创作工作台 |
| /anime/:id | 动漫主页（豆瓣风格） |
| /player/:episodeId | 视频播放器页面 |

## 4. 核心模块设计

### 4.1 分镜脚本生成模块

```typescript
interface StoryboardScene {
  id: string;
  sequence: number;
  description: string;
  dialogue: string;
  action: string;
  cameraAngle: string;
  duration: number;
  characters: string[];
}

interface Storyboard {
  title: string;
  summary: string;
  scenes: StoryboardScene[];
  totalDuration: number;
}
```

### 4.2 角色生成模块

```typescript
interface CarCharacter {
  id: string;
  name: string;
  realCarImage: string;
  animeImage: string;
  personality: string;
  abilities: string[];
  role: 'protagonist' | 'antagonist' | 'supporting';
  vehicleType: string;
  color: string;
}
```

### 4.3 视频生成模块

```typescript
interface VideoGenerationParams {
  prompt: string;
  negativePrompt?: string;
  duration: number;
  resolution: '720p' | '1080p';
  style: 'transformers' | 'cars' | 'custom';
}

interface VideoSegment {
  id: string;
  sceneId: string;
  url: string;
  duration: number;
  status: 'pending' | 'generating' | 'completed' | 'failed';
}
```

## 5. SeedDance2.0 API集成

### 5.1 API配置

```typescript
const ARK_CONFIG = {
  baseURL: 'https://ark.cn-beijing.volces.com/api/v3',
  apiKey: 'ark-0b9841ca-dbf7-4d9a-a837-c50e667c05a1-72fb2',
  modelId: 'ep-20260521180259-8dh64',
};
```

### 5.2 请求格式

```typescript
interface SeedDanceRequest {
  model: string;
  messages: {
    role: 'system' | 'user';
    content: string;
  }[];
  temperature?: number;
  max_tokens?: number;
}
```

## 6. 视频拼接方案

使用FFmpeg.js在浏览器端进行视频拼接：

1. 下载所有生成的视频片段
2. 使用FFmpeg进行转码和拼接
3. 添加转场效果
4. 导出最终视频文件

## 7. 状态管理设计

```typescript
interface AppState {
  // 创作状态
  currentStory: Storyboard | null;
  characters: CarCharacter[];
  videoSegments: VideoSegment[];
  
  // 生成状态
  isGeneratingScript: boolean;
  isGeneratingVideo: boolean;
  generationProgress: number;
  
  // 动作
  generateScript: (prompt: string) => Promise<void>;
  addCharacter: (character: CarCharacter) => void;
  generateVideo: () => Promise<void>;
  reset: () => void;
}
```

## 8. 组件结构

```
src/
├── components/
│   ├── common/
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── ProgressBar.tsx
│   │   └── LoadingSpinner.tsx
│   ├── storyboard/
│   │   ├── StoryInput.tsx
│   │   ├── SceneCard.tsx
│   │   ├── SceneTimeline.tsx
│   │   └── ScriptEditor.tsx
│   ├── character/
│   │   ├── ImageUploader.tsx
│   │   ├── CharacterCard.tsx
│   │   ├── CharacterForm.tsx
│   │   └── StyleSelector.tsx
│   ├── video/
│   │   ├── VideoGenerator.tsx
│   │   ├── VideoPreview.tsx
│   │   ├── GenerationControls.tsx
│   │   └── VideoPlayer.tsx
│   └── anime/
│       ├── AnimeHeader.tsx
│       ├── PosterSection.tsx
│       ├── CharacterGrid.tsx
│       ├── SynopsisSection.tsx
│       └── EpisodeList.tsx
├── pages/
│   ├── Workspace.tsx
│   ├── AnimePage.tsx
│   └── VideoPlayer.tsx
├── hooks/
│   ├── useStoryboard.ts
│   ├── useVideoGeneration.ts
│   └── useFFmpeg.ts
├── services/
│   ├── arkApi.ts
│   ├── scriptGenerator.ts
│   └── videoProcessor.ts
├── store/
│   └── index.ts
└── types/
    └── index.ts
```

## 9. 关键依赖

```json
{
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.20.0",
    "zustand": "^4.4.7",
    "axios": "^1.6.2",
    "lucide-react": "^0.294.0",
    "@ffmpeg/ffmpeg": "^0.12.10",
    "@ffmpeg/util": "^0.12.1",
    "framer-motion": "^10.16.16"
  }
}
```

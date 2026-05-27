import axios from 'axios';
import type { 
  ArkConfig, 
  SeedDanceRequest, 
  SeedDanceResponse,
  Storyboard,
  CarCharacter 
} from '@/types';

const ARK_CONFIG: ArkConfig = {
  baseURL: 'https://ark.cn-beijing.volces.com/api/v3',
  apiKey: 'ark-0b9841ca-dbf7-4d9a-a837-c50e667c05a1-72fb2',
  modelId: 'ep-20260521180259-8dh64',
};

const arkClient = axios.create({
  baseURL: ARK_CONFIG.baseURL,
  headers: {
    'Authorization': `Bearer ${ARK_CONFIG.apiKey}`,
    'Content-Type': 'application/json',
  },
  timeout: 120000,
});

// 生成分镜脚本
export async function generateStoryboardScript(prompt: string): Promise<Storyboard> {
  const systemPrompt = `你是一位专业的动画分镜脚本编剧，擅长创作汽车题材的动漫故事。
请根据用户的描述，生成一个详细的分镜脚本，包含以下内容：
1. 故事标题
2. 故事简介
3. 类型/风格
4. 详细的分镜场景（每个场景包含：场景标题、描述、对话、动作、镜头角度、时长、出场角色、地点、时间）

请以JSON格式返回，格式如下：
{
  "title": "故事标题",
  "summary": "故事简介",
  "genre": "类型",
  "scenes": [
    {
      "sequence": 1,
      "title": "场景标题",
      "description": "场景描述",
      "dialogue": "对话内容",
      "action": "动作描述",
      "cameraAngle": "镜头角度",
      "duration": 5,
      "characters": ["角色名"],
      "location": "地点",
      "timeOfDay": "时间"
    }
  ]
}`;

  try {
    const request: SeedDanceRequest = {
      model: ARK_CONFIG.modelId,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: prompt }
      ],
      temperature: 0.8,
      max_tokens: 4000,
    };

    const response = await arkClient.post<SeedDanceResponse>('/chat/completions', request);
    
    const content = response.data.choices[0]?.message?.content;
    if (!content) {
      throw new Error('API返回内容为空');
    }

    // 解析JSON响应
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error('无法解析API响应');
    }

    const storyData = JSON.parse(jsonMatch[0]);
    
    return {
      id: Date.now().toString(),
      title: storyData.title,
      summary: storyData.summary,
      genre: storyData.genre,
      scenes: storyData.scenes.map((scene: any, index: number) => ({
        id: `scene-${index + 1}`,
        sequence: scene.sequence || index + 1,
        title: scene.title,
        description: scene.description,
        dialogue: scene.dialogue,
        action: scene.action,
        cameraAngle: scene.cameraAngle,
        duration: scene.duration || 5,
        characters: scene.characters || [],
        location: scene.location,
        timeOfDay: scene.timeOfDay,
      })),
      totalDuration: storyData.scenes.reduce((sum: number, scene: any) => sum + (scene.duration || 5), 0),
      createdAt: new Date(),
    };
  } catch (error) {
    console.error('生成脚本失败:', error);
    throw error;
  }
}

// 生成角色描述
export async function generateCharacterDescription(
  carType: string, 
  color: string, 
  role: string
): Promise<Partial<CarCharacter>> {
  const systemPrompt = `你是一位汽车动漫角色设计师。请根据车辆信息生成一个独特的动漫角色设定。
请以JSON格式返回，包含：name（角色名）、personality（性格）、abilities（能力数组）、description（详细描述）`;

  const userPrompt = `请为一辆${color}色的${carType}设计一个${role}角色。`;

  try {
    const request: SeedDanceRequest = {
      model: ARK_CONFIG.modelId,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt }
      ],
      temperature: 0.9,
      max_tokens: 2000,
    };

    const response = await arkClient.post<SeedDanceResponse>('/chat/completions', request);
    
    const content = response.data.choices[0]?.message?.content;
    if (!content) {
      throw new Error('API返回内容为空');
    }

    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error('无法解析API响应');
    }

    const charData = JSON.parse(jsonMatch[0]);
    
    return {
      name: charData.name,
      personality: charData.personality,
      abilities: charData.abilities || [],
      description: charData.description,
    };
  } catch (error) {
    console.error('生成角色描述失败:', error);
    throw error;
  }
}

// 生成视频提示词
export async function generateVideoPrompt(scene: {
  description: string;
  action: string;
  characters: string[];
  location: string;
  timeOfDay: string;
}): Promise<string> {
  const systemPrompt = `你是一位AI视频生成提示词专家。请将分镜场景转换为适合SeedDance视频生成模型的英文提示词。
提示词应该：
1. 详细描述视觉场景
2. 包含动画风格（变形金刚/汽车总动员风格）
3. 描述摄像机运动和角度
4. 包含光影效果
5. 控制在200词以内

只返回提示词文本，不要其他内容。`;

  const userPrompt = `场景描述：${scene.description}
动作：${scene.action}
角色：${scene.characters.join(', ')}
地点：${scene.location}
时间：${scene.timeOfDay}`;

  try {
    const request: SeedDanceRequest = {
      model: ARK_CONFIG.modelId,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt }
      ],
      temperature: 0.7,
      max_tokens: 500,
    };

    const response = await arkClient.post<SeedDanceResponse>('/chat/completions', request);
    
    return response.data.choices[0]?.message?.content || '';
  } catch (error) {
    console.error('生成视频提示词失败:', error);
    throw error;
  }
}

export { ARK_CONFIG };

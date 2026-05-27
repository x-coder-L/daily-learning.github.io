import { useState } from 'react';
import { Car, Palette, User, Star, Upload, Sparkles } from 'lucide-react';
import Button from '@/components/common/Button';
import Card from '@/components/common/Card';
import { useAppStore } from '@/store';
import type { CharacterRole } from '@/types';

const CharacterForm = () => {
  const { addCharacter } = useAppStore();
  const [isGenerating, setIsGenerating] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    vehicleType: '',
    color: '',
    role: 'protagonist' as CharacterRole,
    personality: '',
    abilities: [] as string[],
    description: '',
    uploadedImage: null as string | null,
  });
  const [newAbility, setNewAbility] = useState('');

  const roles: { value: CharacterRole; label: string; color: string }[] = [
    { value: 'protagonist', label: '主角', color: 'text-energy-orange' },
    { value: 'antagonist', label: '反派', color: 'text-neon-purple' },
    { value: 'supporting', label: '配角', color: 'text-neon-blue' },
  ];

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, uploadedImage: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddAbility = () => {
    if (newAbility.trim() && !formData.abilities.includes(newAbility.trim())) {
      setFormData(prev => ({
        ...prev,
        abilities: [...prev.abilities, newAbility.trim()]
      }));
      setNewAbility('');
    }
  };

  const handleRemoveAbility = (ability: string) => {
    setFormData(prev => ({
      ...prev,
      abilities: prev.abilities.filter(a => a !== ability)
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.vehicleType) return;

    setIsGenerating(true);
    
    // 模拟AI生成角色
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    addCharacter({
      id: Date.now().toString(),
      ...formData,
      animeImage: formData.uploadedImage || undefined,
    });

    setIsGenerating(false);
    setFormData({
      name: '',
      vehicleType: '',
      color: '',
      role: 'protagonist',
      personality: '',
      abilities: [],
      description: '',
      uploadedImage: null,
    });
  };

  return (
    <Card className="p-6" neon>
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-energy-orange to-energy-yellow flex items-center justify-center">
          <Car className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="text-xl font-display font-bold text-white">设计车辆角色</h2>
          <p className="text-sm text-gray-400">为你的动漫创建独特的汽车角色</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* 图片上传 */}
        <div className="flex justify-center">
          <label className="relative cursor-pointer group">
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
            />
            <div className={`w-32 h-32 rounded-2xl border-2 border-dashed border-dark-border flex flex-col items-center justify-center transition-all duration-300 group-hover:border-neon-blue/50 ${formData.uploadedImage ? 'border-neon-blue' : ''}`}>
              {formData.uploadedImage ? (
                <img src={formData.uploadedImage} alt="Preview" className="w-full h-full object-cover rounded-2xl" />
              ) : (
                <>
                  <Upload className="w-8 h-8 text-gray-500 mb-2" />
                  <span className="text-xs text-gray-500">上传汽车图片</span>
                </>
              )}
            </div>
            {formData.uploadedImage && (
              <div className="absolute inset-0 bg-black/50 rounded-2xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-xs text-white">更换图片</span>
              </div>
            )}
          </label>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-gray-400 mb-1">角色名称</label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                placeholder="例如：烈焰"
                className="input-field pl-10"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-1">车辆类型</label>
            <div className="relative">
              <Car className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                type="text"
                value={formData.vehicleType}
                onChange={(e) => setFormData(prev => ({ ...prev, vehicleType: e.target.value }))}
                placeholder="例如：跑车"
                className="input-field pl-10"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-gray-400 mb-1">车身颜色</label>
            <div className="relative">
              <Palette className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                type="text"
                value={formData.color}
                onChange={(e) => setFormData(prev => ({ ...prev, color: e.target.value }))}
                placeholder="例如：红色"
                className="input-field pl-10"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-1">角色定位</label>
            <div className="flex gap-2">
              {roles.map((role) => (
                <button
                  key={role.value}
                  type="button"
                  onClick={() => setFormData(prev => ({ ...prev, role: role.value }))}
                  className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-all duration-300 ${
                    formData.role === role.value
                      ? 'bg-neon-blue/20 text-neon-blue border border-neon-blue/50'
                      : 'bg-dark-bg/50 text-gray-400 border border-dark-border hover:border-neon-blue/30'
                  }`}
                >
                  {role.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div>
          <label className="block text-sm text-gray-400 mb-1">性格特点</label>
          <input
            type="text"
            value={formData.personality}
            onChange={(e) => setFormData(prev => ({ ...prev, personality: e.target.value }))}
            placeholder="例如：热血、勇敢、正义感强"
            className="input-field"
          />
        </div>

        <div>
          <label className="block text-sm text-gray-400 mb-1">特殊能力</label>
          <div className="flex gap-2 mb-2">
            <input
              type="text"
              value={newAbility}
              onChange={(e) => setNewAbility(e.target.value)}
              placeholder="添加能力..."
              className="input-field flex-1"
              onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddAbility())}
            />
            <Button type="button" variant="secondary" size="sm" onClick={handleAddAbility}>
              添加
            </Button>
          </div>
          <div className="flex flex-wrap gap-2">
            {formData.abilities.map((ability) => (
              <span
                key={ability}
                className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-neon-blue/10 text-neon-blue text-sm border border-neon-blue/30"
              >
                <Star className="w-3 h-3" />
                {ability}
                <button
                  type="button"
                  onClick={() => handleRemoveAbility(ability)}
                  className="ml-1 hover:text-white"
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm text-gray-400 mb-1">角色描述</label>
          <textarea
            value={formData.description}
            onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
            placeholder="详细描述这个角色的背景故事..."
            className="input-field min-h-[80px] resize-none"
          />
        </div>

        <Button
          type="submit"
          isLoading={isGenerating}
          leftIcon={<Sparkles className="w-5 h-5" />}
          className="w-full"
        >
          {isGenerating ? 'AI生成中...' : '创建角色'}
        </Button>
      </form>
    </Card>
  );
};

export default CharacterForm;

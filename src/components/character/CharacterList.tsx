import { User, Star, Trash2, Crown, Skull, Heart } from 'lucide-react';
import Card from '@/components/common/Button';
import { useAppStore } from '@/store';
import type { CharacterRole } from '@/types';

const roleConfig: Record<CharacterRole, { icon: typeof Crown; color: string; label: string }> = {
  protagonist: { icon: Crown, color: 'text-energy-orange', label: '主角' },
  antagonist: { icon: Skull, color: 'text-neon-purple', label: '反派' },
  supporting: { icon: Heart, color: 'text-neon-blue', label: '配角' },
};

const CharacterList = () => {
  const { characters, removeCharacter } = useAppStore();

  if (characters.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        <User className="w-12 h-12 mx-auto mb-3 opacity-50" />
        <p>还没有创建角色</p>
        <p className="text-sm">在左侧表单中添加你的第一个车辆角色</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {characters.map((character) => {
        const RoleIcon = roleConfig[character.role].icon;
        const roleColor = roleConfig[character.role].color;
        const roleLabel = roleConfig[character.role].label;

        return (
          <div
            key={character.id}
            className="glass-card p-4 group hover:border-neon-blue/50 transition-all duration-300"
          >
            <div className="flex gap-4">
              {/* Avatar */}
              <div className="relative">
                <div className={`w-16 h-16 rounded-xl overflow-hidden ${!character.animeImage ? 'bg-gradient-to-br from-neon-blue to-neon-purple' : ''}`}>
                  {character.animeImage ? (
                    <img
                      src={character.animeImage}
                      alt={character.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <User className="w-8 h-8 text-white" />
                    </div>
                  )}
                </div>
                <div className={`absolute -top-1 -right-1 w-6 h-6 rounded-full bg-dark-card border-2 border-dark-border flex items-center justify-center ${roleColor}`}>
                  <RoleIcon className="w-3 h-3" />
                </div>
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-bold text-white truncate">{character.name}</h3>
                  <span className={`text-xs ${roleColor}`}>{roleLabel}</span>
                </div>
                <p className="text-sm text-gray-400 mb-2">
                  {character.color} · {character.vehicleType}
                </p>
                {character.personality && (
                  <p className="text-xs text-gray-500 line-clamp-1">{character.personality}</p>
                )}
              </div>

              {/* Actions */}
              <button
                onClick={() => removeCharacter(character.id)}
                className="opacity-0 group-hover:opacity-100 p-2 text-gray-500 hover:text-red-400 transition-all duration-300"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            {/* Abilities */}
            {character.abilities.length > 0 && (
              <div className="mt-3 pt-3 border-t border-dark-border">
                <div className="flex flex-wrap gap-1">
                  {character.abilities.map((ability) => (
                    <span
                      key={ability}
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-neon-blue/10 text-neon-blue text-xs"
                    >
                      <Star className="w-3 h-3" />
                      {ability}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default CharacterList;

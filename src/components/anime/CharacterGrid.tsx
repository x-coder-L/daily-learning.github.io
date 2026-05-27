import { User, Crown, Skull, Heart, Star } from 'lucide-react';
import { useAppStore } from '@/store';
import type { CharacterRole } from '@/types';

const roleConfig: Record<CharacterRole, { icon: typeof Crown; color: string; bgColor: string; label: string }> = {
  protagonist: { 
    icon: Crown, 
    color: 'text-energy-orange', 
    bgColor: 'bg-energy-orange/20',
    label: '主角' 
  },
  antagonist: { 
    icon: Skull, 
    color: 'text-neon-purple', 
    bgColor: 'bg-neon-purple/20',
    label: '反派' 
  },
  supporting: { 
    icon: Heart, 
    color: 'text-neon-blue', 
    bgColor: 'bg-neon-blue/20',
    label: '配角' 
  },
};

const CharacterGrid = () => {
  const { characters } = useAppStore();

  if (characters.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        <User className="w-12 h-12 mx-auto mb-3 opacity-50" />
        <p>暂无角色信息</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {characters.map((character) => {
        const config = roleConfig[character.role];
        const RoleIcon = config.icon;

        return (
          <div
            key={character.id}
            className="glass-card p-4 group hover:border-neon-blue/50 transition-all duration-300"
          >
            {/* Avatar */}
            <div className="relative mb-3">
              <div className="aspect-square rounded-xl overflow-hidden bg-gradient-to-br from-dark-bg to-dark-card">
                {character.animeImage ? (
                  <img
                    src={character.animeImage}
                    alt={character.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <User className="w-12 h-12 text-gray-600" />
                  </div>
                )}
              </div>
              <div className={`absolute top-2 right-2 px-2 py-1 rounded-full ${config.bgColor} ${config.color} text-xs font-medium`}>
                {config.label}
              </div>
            </div>

            {/* Info */}
            <h3 className="font-bold text-white mb-1">{character.name}</h3>
            <p className="text-sm text-gray-400 mb-2">
              {character.color} · {character.vehicleType}
            </p>

            {character.personality && (
              <p className="text-xs text-gray-500 mb-3 line-clamp-2">
                {character.personality}
              </p>
            )}

            {/* Abilities */}
            {character.abilities.length > 0 && (
              <div className="flex flex-wrap gap-1">
                {character.abilities.slice(0, 3).map((ability) => (
                  <span
                    key={ability}
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-neon-blue/10 text-neon-blue text-xs"
                  >
                    <Star className="w-3 h-3" />
                    {ability}
                  </span>
                ))}
                {character.abilities.length > 3 && (
                  <span className="px-2 py-0.5 text-xs text-gray-500">
                    +{character.abilities.length - 3}
                  </span>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default CharacterGrid;

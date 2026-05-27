interface ProgressBarProps {
  progress: number;
  label?: string;
  showPercentage?: boolean;
  size?: 'sm' | 'md' | 'lg';
  color?: 'blue' | 'purple' | 'orange';
}

const ProgressBar = ({ 
  progress, 
  label, 
  showPercentage = true,
  size = 'md',
  color = 'blue'
}: ProgressBarProps) => {
  const clampedProgress = Math.min(100, Math.max(0, progress));
  
  const sizes = {
    sm: 'h-1',
    md: 'h-2',
    lg: 'h-3',
  };
  
  const colors = {
    blue: 'from-neon-blue to-neon-purple',
    purple: 'from-neon-purple to-neon-pink',
    orange: 'from-energy-orange to-energy-yellow',
  };

  return (
    <div className="w-full">
      {(label || showPercentage) && (
        <div className="flex justify-between items-center mb-2">
          {label && <span className="text-sm text-gray-400">{label}</span>}
          {showPercentage && (
            <span className="text-sm font-medium text-neon-blue">
              {Math.round(clampedProgress)}%
            </span>
          )}
        </div>
      )}
      <div className={`w-full ${sizes[size]} bg-dark-border rounded-full overflow-hidden`}>
        <div
          className={`h-full bg-gradient-to-r ${colors[color]} rounded-full transition-all duration-500 ease-out`}
          style={{ width: `${clampedProgress}%` }}
        >
          {clampedProgress > 0 && (
            <div className="w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" 
                 style={{ backgroundSize: '200% 100%' }} />
          )}
        </div>
      </div>
    </div>
  );
};

export default ProgressBar;

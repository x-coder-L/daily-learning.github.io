import { forwardRef } from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  glass?: boolean;
  neon?: boolean;
  hover?: boolean;
}

const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ children, glass = true, neon = false, hover = true, className = '', ...props }, ref) => {
    const baseStyles = 'rounded-2xl overflow-hidden';
    
    const glassStyles = glass 
      ? 'bg-dark-card/80 backdrop-blur-xl border border-dark-border/50' 
      : 'bg-dark-card border border-dark-border';
    
    const neonStyles = neon 
      ? 'border-neon-blue/30 shadow-[0_0_20px_rgba(0,212,255,0.1)]' 
      : '';
    
    const hoverStyles = hover 
      ? 'transition-all duration-300 hover:-translate-y-2 hover:shadow-card hover:border-neon-blue/30' 
      : '';

    return (
      <div
        ref={ref}
        className={`${baseStyles} ${glassStyles} ${neonStyles} ${hoverStyles} ${className}`}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = 'Card';

export default Card;

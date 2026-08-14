import React from 'react';

interface AvatarProps {
  name: string;
  size?: 'sm' | 'md' | 'lg';
  src?: string;
  role?: string;
  className?: string;
}

export const Avatar: React.FC<AvatarProps> = ({
  name,
  size = 'md',
  src,
  role,
  className = '',
}) => {
  const sizeStyles = {
    sm: 'w-6 h-6 text-[10px]',
    md: 'w-8 h-8 text-xs',
    lg: 'w-10 h-10 text-sm font-bold',
  };

  const initial = name.charAt(0).toUpperCase();

  return (
    <div className={`inline-flex items-center gap-2 font-sans ${className}`}>
      {src ? (
        <img src={src} alt={name} className={`rounded-full object-cover border border-border ${sizeStyles[size]}`} />
      ) : (
        <div className={`rounded-full bg-accent/10 border border-accent/30 flex items-center justify-center font-mono font-semibold text-accent ${sizeStyles[size]}`}>
          {initial}
        </div>
      )}

      {role && (
        <div className="text-left">
          <p className="text-xs font-semibold text-primary truncate leading-tight">{name}</p>
          <span className="text-[10px] font-mono text-muted uppercase block">{role}</span>
        </div>
      )}
    </div>
  );
};

import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  hoverable?: boolean;
  active?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  onClick,
  hoverable = false,
  active = false,
}) => {
  const baseStyle = 'bg-surface border border-border rounded-[10px] p-4 transition-all duration-150';
  const hoverStyle = hoverable ? 'hover:border-border-hover hover:bg-elevated/50 cursor-pointer' : '';
  const activeStyle = active ? 'border-accent ring-1 ring-accent' : '';

  return (
    <div
      onClick={onClick}
      className={`${baseStyle} ${hoverStyle} ${activeStyle} ${className}`}
    >
      {children}
    </div>
  );
};

import React from 'react';

interface LoadingSkeletonProps {
  className?: string;
  rows?: number;
}

export const LoadingSkeleton: React.FC<LoadingSkeletonProps> = ({
  className = 'h-6 w-full',
  rows = 1,
}) => {
  return (
    <div className="space-y-2 w-full">
      {Array.from({ length: rows }).map((_, i) => (
        <div
          key={i}
          className={`animate-shimmer rounded border border-border/60 ${className}`}
        />
      ))}
    </div>
  );
};

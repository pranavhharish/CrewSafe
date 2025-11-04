import React from 'react';
import { getStatusFromScore, getStatusColor } from '../../lib/fatigueThresholds';

interface FatigueStatusRingProps {
  score: number;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
  animated?: boolean;
}

const FatigueStatusRing: React.FC<FatigueStatusRingProps> = ({
  score,
  size = 'md',
  showLabel = true,
  animated = true,
}) => {

  const sizeConfig = {
    sm: { size: 80, radius: 32, strokeWidth: 4 },
    md: { size: 140, radius: 55, strokeWidth: 5 },
    lg: { size: 200, radius: 80, strokeWidth: 6 },
  };

  const config = sizeConfig[size];
  const status = getStatusFromScore(score);
  const colors = getStatusColor(score);
  const circumference = 2 * Math.PI * config.radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div
      className="flex flex-col items-center justify-center"
      role="status"
      aria-live="polite"
      aria-label={`Fatigue score: ${score}, Status: ${status}`}
    >
      <div className={`relative inline-flex items-center justify-center ${colors.bg} rounded-full p-4`}>
        <svg
          width={config.size}
          height={config.size}
          className="transform -rotate-90"
        >
          {/* Background circle */}
          <circle
            cx={config.size / 2}
            cy={config.size / 2}
            r={config.radius}
            fill="none"
            stroke="#e5e7eb"
            strokeWidth={config.strokeWidth}
          />
          {/* Progress circle */}
          <circle
            cx={config.size / 2}
            cy={config.size / 2}
            r={config.radius}
            fill="none"
            stroke={colors.stroke}
            strokeWidth={config.strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className={animated ? 'transition-all duration-1000 ease-out' : ''}
            style={{
              filter: 'drop-shadow(0 4px 6px rgba(0, 0, 0, 0.1))',
            }}
          />
        </svg>

        {/* Center content */}
        <div className="absolute flex flex-col items-center justify-center">
          <div className={`text-4xl font-bold ${colors.text}`}>{score}</div>
          {showLabel && (
            <div className={`text-xs font-semibold ${colors.text} mt-1`}>
              {colors.label}
            </div>
          )}
        </div>
      </div>

      {/* Legend */}
      <div className="sr-only">
        Your current fatigue score is {score} out of 100, which means you are {status} for duty.
      </div>
    </div>
  );
};

export default FatigueStatusRing;

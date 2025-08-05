interface CircularProgressProps {
  percentage: number;
  size?: number;
  strokeWidth?: number;
}

export function CircularProgress({ percentage, size = 120, strokeWidth = 8 }: CircularProgressProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (percentage / 100) * circumference;

  // Responsive size adjustments
  const responsiveSize = size;
  const responsiveStroke = strokeWidth;
  const responsiveRadius = (responsiveSize - responsiveStroke) / 2;

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg
        className="transform -rotate-90 w-24 h-24 sm:w-28 sm:h-28 lg:w-32 lg:h-32"
        viewBox={`0 0 ${responsiveSize} ${responsiveSize}`}
      >
        <circle
          cx={responsiveSize / 2}
          cy={responsiveSize / 2}
          r={responsiveRadius}
          stroke="rgba(255, 255, 255, 0.2)"
          strokeWidth={responsiveStroke}
          fill="transparent"
        />
        <circle
          cx={responsiveSize / 2}
          cy={responsiveSize / 2}
          r={responsiveRadius}
          stroke="#4ade80"
          strokeWidth={responsiveStroke}
          fill="transparent"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-all duration-300 ease-in-out"
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white">{percentage}%</span>
      </div>
    </div>
  );
}
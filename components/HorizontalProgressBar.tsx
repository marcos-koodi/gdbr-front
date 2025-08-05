interface ProgressSegment {
  value: number;
  color: string;
  label?: string;
}

interface HorizontalProgressBarProps {
  title: string;
  segments: ProgressSegment[];
  timeLabels: string[];
}

export function HorizontalProgressBar({ title, segments, timeLabels }: HorizontalProgressBarProps) {
  const total = segments.reduce((sum, segment) => sum + segment.value, 0);

  return (
    <div className="space-y-2">
      <div className="flex items-center space-x-2">
        <span className="text-white text-sm font-medium">{title}:</span>
      </div>
      <div className="relative">
        <div className="flex h-8 bg-gray-700 rounded overflow-hidden">
          {segments.map((segment, index) => (
            <div
              key={index}
              className="flex items-center justify-center text-xs font-medium text-white relative"
              style={{
                width: `${(segment.value / total) * 100}%`,
                backgroundColor: segment.color,
              }}
            >
              {segment.value > 0 && (
                <span className="px-1 hidden sm:block">{segment.value}</span>
              )}
            </div>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-3 sm:flex sm:justify-between text-xs text-gray-400 mt-1 gap-1">
        {timeLabels.map((label, index) => (
          <span key={index} className="text-center sm:text-left">{label}</span>
        ))}
      </div>
    </div>
  );
}
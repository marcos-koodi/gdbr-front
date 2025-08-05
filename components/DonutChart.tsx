import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

interface DonutChartProps {
  title: string;
  data: Array<{
    name: string;
    value: number;
    color: string;
  }>;
  centerValue?: string;
}

export function DonutChart({ title, data, centerValue }: DonutChartProps) {
  return (
    <div className="bg-gray-800 rounded-lg p-3 sm:p-4 lg:p-6">
      <h3 className="text-white font-medium mb-2 sm:mb-4 text-sm sm:text-base">{title}</h3>
      <div className="relative">
        <ResponsiveContainer width="100%" height={160}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={30}
              outerRadius={60}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        {centerValue && (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-white text-sm sm:text-lg font-bold">{centerValue}</span>
          </div>
        )}
      </div>
      <div className="mt-2 sm:mt-4 space-y-1 max-h-24 sm:max-h-none overflow-y-auto">
        {data.map((item, index) => (
          <div key={index} className="flex items-center justify-between text-xs sm:text-sm">
            <div className="flex items-center space-x-2 min-w-0 flex-1">
              <div
                className="w-2 h-2 sm:w-3 sm:h-3 rounded flex-shrink-0"
                style={{ backgroundColor: item.color }}
              />
              <span className="text-gray-300 truncate">{item.name}</span>
            </div>
            <span className="text-white ml-2 flex-shrink-0">{item.value}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}
import { Card } from './ui/card';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface MetricCardProps {
  title: string;
  value: string | number;
  change: number;
  icon: React.ReactNode;
  description?: string;
}

export function MetricCard({ title, value, change, icon, description }: MetricCardProps) {
  const isPositive = change >= 0;
  
  return (
    <Card className="p-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-primary/10 rounded-lg text-primary">
            {icon}
          </div>
          <div>
            <p className="text-muted-foreground">{title}</p>
            <h3 className="text-2xl text-foreground">{value}</h3>
          </div>
        </div>
        <div className={`flex items-center space-x-1 ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
          {isPositive ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
          <span className="text-sm">{Math.abs(change)}%</span>
        </div>
      </div>
      {description && (
        <p className="text-sm text-muted-foreground mt-3">{description}</p>
      )}
    </Card>
  );
}
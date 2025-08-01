import { TrendingUp, CreditCard, PiggyBank, BarChart3, Calendar } from "lucide-react";

interface QuickMetricsProps {
  metrics: {
    totalSpent?: string;
    totalTransactions?: number;
    averageDaily?: string;
    budgetRemaining?: string;
  };
}

export default function QuickMetrics({ metrics }: QuickMetricsProps) {
  const {
    totalSpent = "0.00",
    totalTransactions = 0,
    averageDaily = "0.00",
    budgetRemaining = "0.00"
  } = metrics;

  const budgetRemainingNum = parseFloat(budgetRemaining);
  const budgetPercentage = budgetRemainingNum > 0 ? 65 : 0; // Mock calculation

  const metricCards = [
    {
      label: "Spent",
      value: `$${totalSpent}`,
      change: "↓ 12% vs last month",
      changeType: "positive",
      icon: CreditCard,
    },
    {
      label: "Budget Left",
      value: `$${budgetRemaining}`,
      change: `${budgetPercentage}% remaining`,
      changeType: budgetPercentage > 50 ? "positive" : "warning",
      icon: PiggyBank,
    },
    {
      label: "Transactions",
      value: totalTransactions.toString(),
      change: "↑ 8% vs last month",
      changeType: "positive",
      icon: BarChart3,
    },
    {
      label: "Avg Daily",
      value: `$${averageDaily}`,
      change: "↑ 5% vs last month",
      changeType: "negative",
      icon: Calendar,
    },
  ];

  return (
    <div className="space-y-3">
      <h2 className="text-sm font-semibold text-gray-700 flex items-center">
        <TrendingUp className="h-4 w-4 text-secondary mr-2" />
        This Month Overview
      </h2>
      
      <div className="grid grid-cols-2 gap-3">
        {metricCards.map((metric, index) => (
          <div
            key={index}
            className="metric-card bg-white border border-gray-200 rounded-lg p-3 cursor-pointer hover:shadow-md transition-all"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500">{metric.label}</p>
                <p className="text-lg font-semibold text-gray-900">{metric.value}</p>
                <p className={`text-xs ${
                  metric.changeType === 'positive' 
                    ? 'text-secondary' 
                    : metric.changeType === 'warning'
                    ? 'text-warning'
                    : 'text-destructive'
                }`}>
                  {metric.change}
                </p>
              </div>
              <metric.icon className="h-5 w-5 text-gray-400" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

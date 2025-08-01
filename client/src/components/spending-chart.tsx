import { PieChart, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface SpendingChartProps {
  categories: Array<{
    category: string;
    amount: string;
    percentage: number;
  }>;
}

export default function SpendingChart({ categories }: SpendingChartProps) {
  const categoryColors = [
    "bg-primary",
    "bg-secondary", 
    "bg-warning",
    "bg-purple-500",
    "bg-pink-500",
    "bg-indigo-500"
  ];

  return (
    <div className="space-y-3">
      <h2 className="text-sm font-semibold text-gray-700 flex items-center">
        <PieChart className="h-4 w-4 text-secondary mr-2" />
        Top Categories
      </h2>
      
      <div className="bg-white border border-gray-200 rounded-lg p-3">
        <div className="space-y-2">
          {categories.length === 0 ? (
            <div className="text-center py-4">
              <p className="text-sm text-gray-600">No spending data available</p>
            </div>
          ) : (
            categories.slice(0, 5).map((category, index) => (
              <div key={category.category} className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div 
                    className={`w-3 h-3 rounded-full ${
                      categoryColors[index % categoryColors.length]
                    }`}
                  />
                  <span className="text-sm text-gray-700">{category.category}</span>
                </div>
                <div className="text-right">
                  <span className="text-sm font-medium text-gray-900">
                    ${category.amount}
                  </span>
                  <span className="text-xs text-gray-500 ml-1">
                    {category.percentage}%
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
        
        <Button
          variant="ghost"
          size="sm"
          className="w-full mt-3 text-xs text-primary hover:text-blue-800"
        >
          <BarChart3 className="h-3 w-3 mr-1" />
          View Detailed Analytics
        </Button>
      </div>
    </div>
  );
}

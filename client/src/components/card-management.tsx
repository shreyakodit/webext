import { CreditCard, MoreVertical } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { Card } from "@shared/schema";

interface CardManagementProps {
  cards: Card[];
}

export default function CardManagement({ cards }: CardManagementProps) {
  const getUtilizationPercentage = (balance: string, limit: string) => {
    const balanceNum = parseFloat(balance);
    const limitNum = parseFloat(limit);
    return limitNum > 0 ? Math.round((balanceNum / limitNum) * 100) : 0;
  };

  const getCardGradient = (cardType: string, index: number) => {
    const gradients = [
      "bg-gradient-to-r from-blue-600 to-blue-400",
      "bg-gradient-to-r from-gray-800 to-gray-600",
      "bg-gradient-to-r from-purple-600 to-purple-400",
      "bg-gradient-to-r from-green-600 to-green-400",
    ];
    return gradients[index % gradients.length];
  };

  return (
    <div className="space-y-3">
      <h2 className="text-sm font-semibold text-gray-700 flex items-center">
        <CreditCard className="h-4 w-4 text-secondary mr-2" />
        My Cards
      </h2>
      
      {cards.length === 0 ? (
        <div className="bg-white border border-gray-200 rounded-lg p-3 text-center">
          <p className="text-sm text-gray-600">No cards available</p>
        </div>
      ) : (
        cards.map((card, index) => {
          const utilization = getUtilizationPercentage(card.balance, card.creditLimit);
          
          return (
            <div key={card.id} className="bg-white border border-gray-200 rounded-lg p-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`w-8 h-6 rounded flex items-center justify-center ${getCardGradient(card.cardType, index)}`}>
                    <CreditCard className="h-3 w-3 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">{card.name}</p>
                    <p className="text-xs text-gray-500">•••• {card.lastFour}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge 
                    variant={card.isBlocked ? "destructive" : "default"}
                    className="text-xs"
                  >
                    {card.isBlocked ? "Blocked" : card.isActive ? "Active" : "Inactive"}
                  </Badge>
                  <button className="text-gray-400 hover:text-gray-600 transition-colors">
                    <MoreVertical className="h-4 w-4" />
                  </button>
                </div>
              </div>
              
              <div className="mt-2 flex items-center justify-between text-xs text-gray-500">
                <span>Balance: ${card.balance}</span>
                <span>Limit: ${card.creditLimit}</span>
              </div>
              
              <div className="mt-2 bg-gray-100 rounded-full h-1">
                <div 
                  className="bg-primary h-1 rounded-full transition-all"
                  style={{ width: `${Math.min(utilization, 100)}%` }}
                />
              </div>
            </div>
          );
        })
      )}
    </div>
  );
}

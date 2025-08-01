import { Target, List, Download, Headphones, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

export default function QuickActions() {
  const { toast } = useToast();

  const handleAction = (action: string) => {
    toast({
      title: "Action Triggered",
      description: `${action} feature would be implemented here.`,
    });
  };

  const actions = [
    {
      label: "Set Budget",
      icon: Target,
      action: "Set Budget",
    },
    {
      label: "Transactions",
      icon: List,
      action: "View Transactions",
    },
    {
      label: "Export Data",
      icon: Download,
      action: "Export Data",
    },
    {
      label: "Support",
      icon: Headphones,
      action: "Contact Support",
    },
  ];

  return (
    <div className="space-y-3">
      <h2 className="text-sm font-semibold text-gray-700 flex items-center">
        <Zap className="h-4 w-4 text-secondary mr-2" />
        Quick Actions
      </h2>
      
      <div className="grid grid-cols-2 gap-2">
        {actions.map((action, index) => (
          <Button
            key={index}
            variant="outline"
            className="bg-white border border-gray-200 rounded-lg p-3 h-auto flex-col hover:bg-gray-50 transition-colors"
            onClick={() => handleAction(action.action)}
          >
            <action.icon className="h-5 w-5 text-primary mb-1" />
            <span className="text-xs text-gray-700">{action.label}</span>
          </Button>
        ))}
      </div>
    </div>
  );
}

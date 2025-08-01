import { useMutation, useQueryClient } from "@tanstack/react-query";
import { RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface ExtensionFooterProps {
  lastUpdated?: string;
}

export default function ExtensionFooter({ lastUpdated }: ExtensionFooterProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const refreshMutation = useMutation({
    mutationFn: async () => {
      const response = await apiRequest("POST", "/api/refresh");
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/dashboard"] });
      toast({
        title: "Data Refreshed",
        description: "Dashboard data has been updated.",
      });
    },
    onError: () => {
      toast({
        title: "Refresh Failed",
        description: "Failed to refresh data. Please try again.",
        variant: "destructive",
      });
    },
  });

  const formatLastUpdated = (timestamp?: string) => {
    if (!timestamp) return "Never";
    
    const date = new Date(timestamp);
    return date.toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: true 
    });
  };

  return (
    <div className="bg-gray-50 px-4 py-3 border-t border-gray-200">
      <div className="flex items-center justify-between text-xs text-gray-500">
        <span>
          Last updated: {formatLastUpdated(lastUpdated)}
        </span>
        <Button
          variant="ghost"
          size="sm"
          className="text-primary hover:text-blue-800 transition-colors p-0 h-auto"
          onClick={() => refreshMutation.mutate()}
          disabled={refreshMutation.isPending}
        >
          <RefreshCw 
            className={`h-3 w-3 mr-1 ${refreshMutation.isPending ? 'animate-spin' : ''}`} 
          />
          Refresh
        </Button>
      </div>
    </div>
  );
}

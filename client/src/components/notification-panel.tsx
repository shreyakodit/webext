import { useMutation, useQueryClient } from "@tanstack/react-query";
import { AlertTriangle, Calendar, Ban, Check, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { Notification } from "@shared/schema";

interface NotificationPanelProps {
  notifications: Notification[];
}

export default function NotificationPanel({ notifications }: NotificationPanelProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const blockCardMutation = useMutation({
    mutationFn: async (cardId: string) => {
      const response = await apiRequest("POST", `/api/cards/${cardId}/block`);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/dashboard"] });
      toast({
        title: "Card Blocked",
        description: "Your card has been successfully blocked for security.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to block card. Please try again.",
        variant: "destructive",
      });
    },
  });

  const markSafeMutation = useMutation({
    mutationFn: async (transactionId: string) => {
      const response = await apiRequest("POST", `/api/transactions/${transactionId}/mark-safe`);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/dashboard"] });
      toast({
        title: "Transaction Verified",
        description: "Transaction has been marked as safe.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to mark transaction as safe. Please try again.",
        variant: "destructive",
      });
    },
  });

  if (notifications.length === 0) {
    return (
      <div className="space-y-3">
        <h2 className="text-sm font-semibold text-gray-700 flex items-center">
          <AlertTriangle className="h-4 w-4 text-warning mr-2" />
          Active Alerts
        </h2>
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 text-center">
          <p className="text-sm text-gray-600">No active alerts</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <h2 className="text-sm font-semibold text-gray-700 flex items-center">
        <AlertTriangle className="h-4 w-4 text-warning mr-2" />
        Active Alerts
      </h2>
      
      {notifications.map((notification) => (
        <div 
          key={notification.id}
          className={`border rounded-lg p-3 space-y-2 ${
            notification.type === 'fraud' 
              ? 'bg-red-50 border-red-200' 
              : 'bg-blue-50 border-blue-200'
          }`}
        >
          <div className="flex items-start justify-between">
            <div className="flex items-start space-x-2">
              {notification.type === 'fraud' ? (
                <AlertTriangle className="h-4 w-4 text-destructive mt-0.5" />
              ) : (
                <Calendar className="h-4 w-4 text-primary mt-0.5" />
              )}
              <div>
                <p className="text-sm font-medium text-gray-900">{notification.title}</p>
                <p className="text-xs text-gray-600">{notification.message}</p>
                <p className="text-xs text-gray-500">
                  {new Date(notification.createdAt!).toLocaleString()}
                </p>
              </div>
            </div>
          </div>

          {notification.type === 'fraud' && notification.actionRequired && (
            <div className="flex space-x-2">
              <Button
                variant="destructive"
                size="sm"
                className="flex-1 text-xs"
                onClick={() => {
                  const cardId = notification.metadata?.cardId;
                  if (cardId) {
                    blockCardMutation.mutate(cardId);
                  }
                }}
                disabled={blockCardMutation.isPending}
              >
                <Ban className="h-3 w-3 mr-1" />
                Block Card
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="flex-1 text-xs"
                onClick={() => {
                  const transactionId = notification.metadata?.transactionId;
                  if (transactionId) {
                    markSafeMutation.mutate(transactionId);
                  }
                }}
                disabled={markSafeMutation.isPending}
              >
                <Check className="h-3 w-3 mr-1" />
                Mark Safe
              </Button>
            </div>
          )}

          {notification.type === 'bill' && (
            <button className="text-xs text-primary hover:text-blue-800 transition-colors">
              <ExternalLink className="h-3 w-3 mr-1 inline" />
              Pay Now
            </button>
          )}
        </div>
      ))}
    </div>
  );
}

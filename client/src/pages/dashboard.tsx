import { useQuery } from "@tanstack/react-query";
import ExtensionHeader from "@/components/extension-header";
import NotificationPanel from "@/components/notification-panel";
import QuickMetrics from "@/components/quick-metrics";
import SpendingChart from "@/components/spending-chart";
import CardManagement from "@/components/card-management";
import QuickActions from "@/components/quick-actions";
import ExtensionFooter from "@/components/extension-footer";
import { Skeleton } from "@/components/ui/skeleton";

export default function Dashboard() {
  const { data: dashboardData, isLoading, error } = useQuery({
    queryKey: ["/api/dashboard"],
    refetchInterval: 30000, // Refresh every 30 seconds
  });

  if (error) {
    return (
      <div className="extension-popup bg-white shadow-xl">
        <div className="p-4 text-center">
          <p className="text-red-600">Failed to load dashboard data</p>
          <button 
            onClick={() => window.location.reload()} 
            className="mt-2 text-primary hover:text-blue-800"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="extension-popup bg-white shadow-xl">
        <ExtensionHeader notificationCount={0} />
        <div className="p-4 space-y-4">
          <Skeleton className="h-20 w-full" />
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-32 w-full" />
        </div>
      </div>
    );
  }

  const { 
    cards = [], 
    notifications = [], 
    monthlyMetrics = {}, 
    spendingByCategory = [],
    lastUpdated 
  } = dashboardData || {};

  return (
    <div className="extension-popup bg-white shadow-xl">
      <ExtensionHeader notificationCount={notifications.length} />
      
      <div className="p-4 space-y-4">
        <NotificationPanel notifications={notifications} />
        <QuickMetrics metrics={monthlyMetrics} />
        <SpendingChart categories={spendingByCategory} />
        <CardManagement cards={cards} />
        <QuickActions />
      </div>

      <ExtensionFooter lastUpdated={lastUpdated} />
    </div>
  );
}

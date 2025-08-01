import { Bell, Settings, Shield } from "lucide-react";

interface ExtensionHeaderProps {
  notificationCount: number;
}

export default function ExtensionHeader({ notificationCount }: ExtensionHeaderProps) {
  return (
    <div className="bg-primary text-white p-4 flex items-center justify-between">
      <div className="flex items-center space-x-2">
        <Shield className="h-5 w-5" />
        <h1 className="text-lg font-semibold">SecureFinance</h1>
      </div>
      <div className="flex items-center space-x-2">
        <div className="relative">
          <Bell className="h-5 w-5 cursor-pointer hover:text-blue-200 transition-colors" />
          {notificationCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-destructive text-xs rounded-full w-4 h-4 flex items-center justify-center notification-dot text-white">
              {notificationCount}
            </span>
          )}
        </div>
        <Settings className="h-5 w-5 cursor-pointer hover:text-blue-200 transition-colors" />
      </div>
    </div>
  );
}

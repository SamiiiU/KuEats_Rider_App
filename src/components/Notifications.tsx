import React from 'react';
import { useApp } from '../contexts/AppContext';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Bell, Check } from 'lucide-react';
import { Button } from './ui/button';

export const Notifications: React.FC = () => {
  const { notifications, markNotificationAsRead } = useApp();

  const formatTimestamp = (timestamp: Date) => {
    const now = new Date();
    const diff = now.getTime() - timestamp.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-gray-900 mb-2">Notifications</h1>
          <p className="text-gray-500">Stay updated with your delivery activity</p>
        </div>
        {notifications.filter(n => !n.read).length > 0 && (
          <Badge className="text-white" style={{ backgroundColor: '#831615' }}>
            {notifications.filter(n => !n.read).length} New
          </Badge>
        )}
      </div>

      <div className="space-y-3">
        {notifications.length === 0 ? (
          <Card className="p-12 text-center">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center">
                <Bell className="w-8 h-8 text-gray-400" />
              </div>
            </div>
            <h3 className="text-gray-900 mb-2">No notifications</h3>
            <p className="text-gray-500">You're all caught up!</p>
          </Card>
        ) : (
          notifications.map((notification) => (
            <Card 
              key={notification.id} 
              className={`p-4 transition-colors ${
                notification.read ? 'bg-white' : 'border-red-200'
              }`}
              style={notification.read ? {} : { backgroundColor: 'rgba(131, 22, 21, 0.05)' }}
            >
              <div className="flex items-start gap-4">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                  notification.read ? 'bg-gray-100' : ''
                }`}
                style={notification.read ? {} : { backgroundColor: 'rgba(131, 22, 21, 0.1)' }}
                >
                  <Bell className={`w-5 h-5 ${
                    notification.read ? 'text-gray-400' : ''
                  }`}
                  style={notification.read ? {} : { color: '#831615' }}
                   />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-gray-900">{notification.message}</p>
                  <p className="text-sm text-gray-500 mt-1">
                    {formatTimestamp(notification.timestamp)}
                  </p>
                </div>
                {!notification.read && (
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => markNotificationAsRead(notification.id)}
                    className="flex-shrink-0"
                  >
                    <Check className="w-4 h-4" />
                  </Button>
                )}
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  );
};

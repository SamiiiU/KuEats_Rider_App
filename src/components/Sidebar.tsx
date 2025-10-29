import React from 'react';
import { Home, History, Bell, User, LogOut, Bike, X } from 'lucide-react';
import { Button } from './ui/button';
import { useApp } from '../contexts/AppContext';

interface SidebarProps {
  activePage: string;
  setActivePage: (page: string) => void;
  isMobileOpen: boolean;
  onMobileClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activePage, setActivePage, isMobileOpen, onMobileClose }) => {
  const { logout, riderProfile, notifications } = useApp();
  
  const unreadCount = notifications.filter(n => !n.read).length;

  const menuItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'history', label: 'History', icon: History },
    { id: 'notifications', label: 'Notifications', icon: Bell, badge: unreadCount },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  const handleMenuClick = (pageId: string) => {
    setActivePage(pageId);
    onMobileClose();
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onMobileClose}
        />
      )}

      {/* Sidebar */}
      <div className={`
        w-64 bg-white border-r border-gray-200 h-screen flex flex-col
        fixed lg:static top-0 left-0 z-50 
        transition-transform duration-300 ease-in-out
        ${isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Mobile Close Button */}
        <button
          onClick={onMobileClose}
          className="lg:hidden absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-lg"
        >
          <X className="w-5 h-5 text-gray-600" />
        </button>

        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: '#831615' }}>
              <Bike className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 style={{ color: '#831615' }}>KuEats</h1>
              <p className="text-sm text-gray-500">Rider App</p>
            </div>
          </div>
        </div>

        <div className="flex-1 p-4 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => handleMenuClick(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors relative ${
                  isActive
                    ? 'text-white'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
                style={isActive ? { backgroundColor: '#831615' } : {}}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
                {item.badge !== undefined && item.badge > 0 && (
                  <span className="ml-auto bg-white text-xs rounded-full w-5 h-5 flex items-center justify-center" style={{ color: '#831615' }}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div className="p-4 border-t border-gray-200">
          <div className="mb-4 p-3 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-600">{riderProfile.name}</p>
            <p className="text-xs text-gray-400">{riderProfile.email}</p>
          </div>
          <Button
            onClick={logout}
            variant="outline"
            className="w-full justify-start gap-3 text-red-600 border-red-200 hover:bg-red-50 hover:text-red-700"
          >
            <LogOut className="w-5 h-5" />
            Logout
          </Button>
        </div>
      </div>
    </>
  );
};

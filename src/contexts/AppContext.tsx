import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase, Order, MenuItem } from '../lib/supabase';



interface Notification {
  id: string;
  message: string;
  timestamp: Date;
  read: boolean;
}

interface AppContextType {
  isAuthenticated: boolean;
  login: (email: string, password: string) => boolean;
  logout: () => void;
  isAvailable: boolean;
  toggleAvailability: () => void;
  pendingOrders: Order[];
  acceptedOrders: Order[];
  completedOrders: Order[];
  acceptOrder: (orderId: string) => void;
  updateOrderStatus: (orderId: string, status: Order['status']) => void;
  notifications: Notification[];
  markNotificationAsRead: (id: string) => void;
  riderProfile: {
    name: string;
    email: string;
    phone: string;
    vehicleType: string;
    rating: number;
    totalDeliveries: number;
  };
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isAvailable, setIsAvailable] = useState(false);
  const [liveOrders , setLiveOrders] = useState<Order[]>([]);
  const [pendingOrders, setPendingOrders] = useState<Order[]>([]);
  const [acceptedOrders, setAcceptedOrders] = useState<Order[]>([]);
  const [completedOrders, setCompletedOrders] = useState<Order[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      message: 'Welcome to KuEats Rider App!',
      timestamp: new Date(),
      read: false,
    },
  ]);

  const riderProfile = {
    name: 'Abdul Bhai',
    email: 'rider@kueats.com',
    phone: '+1 234 567 8900',
    vehicleType: 'Motorcycle',
    rating: 4.8,
    totalDeliveries: 247,
  };


  const updateOrderStatusInSupabase = async (orderId: string, status: Order['status']) => {
    const { error } = await supabase
      .from('orders')
      .update({ status })
      .eq('id', orderId);

    if (!error) {
      // Update local state (call your existing updateOrderStatus)
      updateOrderStatus(orderId, status);
    }
  };



  // Fetch orders from Supabase
  useEffect(() => {
    let ordersSubscription: any;

    const loadOrders = async () => {
      const { data, error } = await supabase
        .from('orders')
        .select('*')
        .order('created_at', { ascending: false });

      if (!error && data) {
        setPendingOrders(data.filter((o: Order) => o.status === 'preparing' && o.rider_status !== 'accepted'));
        setAcceptedOrders(data.filter((o: Order) => o.rider_status === 'accepted' && o.status !== 'completed' ));
        setCompletedOrders(data.filter((o: Order) => o.status === 'completed' ));
        setLiveOrders(data)
      }
    };

    if (isAuthenticated) {
      loadOrders();

      ordersSubscription = supabase
        .channel('orders_changes')
        .on(
          'postgres_changes',
          {
            event: '*',
            schema: 'public',
            table: 'orders',
          },
          () => {
            loadOrders();
            
          }
        )
        .subscribe();
    }

    return () => {
      if (ordersSubscription) ordersSubscription.unsubscribe();
    };
  }, [isAuthenticated , pendingOrders , completedOrders]);

  const login = (email: string, password: string) => {
    // Simple mock authentication
    if (email && password) {
      setIsAuthenticated(true);
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAuthenticated(false);
  };

  const toggleAvailability = () => {
    setIsAvailable(prev => !prev);
    if (!isAvailable) {
      setNotifications(prev => [{
        id: `notif${Date.now()}`,
        message: 'You are now available for orders',
        timestamp: new Date(),
        read: false,
      }, ...prev]);
    } else {
      setNotifications(prev => [{
        id: `notif${Date.now()}`,
        message: 'You are now unavailable for orders',
        timestamp: new Date(),
        read: false,
      }, ...prev]);
    }
  };

  const acceptOrder = async (orderId: string) => {
    const order = pendingOrders.find(o => o.id === orderId);
    if (order) {
      const acceptedOrder = { ...order, status: 'accepted' as const };
      setAcceptedOrders(prev => [...prev, acceptedOrder]);
      setPendingOrders(prev => prev.filter(o => o.id !== orderId));
      setNotifications(prev => [{
        id: `notif${Date.now()}`,
        message: `Order ${orderId} accepted`,
        timestamp: new Date(),
        read: false,
      }, ...prev]);

      // 2. Update in Supabase
      const { error } = await supabase
        .from('orders')
        .update({ rider_status: 'accepted' })
        .eq('id', orderId);

      if (error) {
        console.error('Error updating rider_status in Supabase:', error.message);
        // optional rollback or notification
      }
    }
  };

  const updateOrderStatus = (orderId: string, status: Order['status']) => {
    if (status === 'completed') {
      const order = acceptedOrders.find(o => o.id === orderId);
      if (order) {
        const completedOrder = { ...order, status };
        setCompletedOrders(prev => [completedOrder, ...prev]);

        // Remove completed orders from pendingOrders entirely
        setPendingOrders(prev => prev.filter(o => o.status !== 'completed' && o.id !== orderId));

        // Remove from acceptedOrders too
        setAcceptedOrders(prev => prev.filter(o => o.id !== orderId));

       

        setNotifications(prev => [{
          id: `notif${Date.now()}`,
          message: `Order ${orderId} delivered successfully`,
          timestamp: new Date(),
          read: false,
        }, ...prev]);
      }
    }
  };



  const markNotificationAsRead = (id: string) => {
    setNotifications(prev =>
      prev.map(n => n.id === id ? { ...n, read: true } : n)
    );
  };

  return (
    <AppContext.Provider
      value={{
        isAuthenticated,
        login,
        logout,
        isAvailable,
        toggleAvailability,
        pendingOrders,
        acceptedOrders,
        completedOrders,
        acceptOrder,
        updateOrderStatus,
        notifications,
        markNotificationAsRead,
        riderProfile,
        updateOrderStatusInSupabase,
        liveOrders 
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

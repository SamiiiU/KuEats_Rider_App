import React, { useState , useEffect } from 'react';
import { useApp } from '../contexts/AppContext';
import { Switch } from './ui/switch';
import { Label } from './ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { OrderCard } from './OrderCard';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Bike, Package } from 'lucide-react';
import { supabase, Order, MenuItem } from '../lib/supabase';

export const Home: React.FC = () => {
  const {
    isAvailable,
    toggleAvailability,
    pendingOrders,
    acceptedOrders,
    acceptOrder,
    updateOrderStatusInSupabase,
    updateOrderStatus,
     liveOrders
  } = useApp();
  const [hasOrdersInProgress , setHasOrdersInProgress] = useState(acceptedOrders.length > 0)

  useEffect(() => {
      setHasOrdersInProgress(acceptedOrders.length > 0);
  } , [acceptedOrders]);

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-gray-900 mb-2">Dashboard</h1>
        <p className="text-gray-500">Manage your deliveries and availability</p>
      </div>

      {/* Availability Toggle */}
      <Card className="p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center ${isAvailable ? 'bg-green-100' : 'bg-gray-100'
              }`}>
              <Bike className={`w-6 h-6 ${isAvailable ? 'text-green-600' : 'text-gray-400'}`} />
            </div>
            <div>
              <Label htmlFor="availability" className="text-gray-900 cursor-pointer">
                Availability Status
              </Label>
              <p className="text-sm text-gray-500">
                {hasOrdersInProgress && isAvailable
                  ? 'Complete your in-progress orders before going offline'
                  : isAvailable
                    ? 'You are currently accepting orders'
                    : 'You are currently offline'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Badge className={isAvailable ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-600'}>
              {isAvailable ? 'Available' : 'Unavailable'}
            </Badge>
            <Switch
              id="availability"
              checked={isAvailable}
              onCheckedChange={toggleAvailability}
              disabled={hasOrdersInProgress && isAvailable}
            />
          </div>
        </div>
      </Card>

      {/* Orders Section */}
      {isAvailable ? (
        <Tabs defaultValue="available" className="space-y-4">
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="available" className="gap-2">
              Available Orders
              {pendingOrders.length > 0 && (
                <Badge className="text-white ml-1" style={{ backgroundColor: '#831615' }}>
                  {pendingOrders.length}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="inProgress" className="gap-2">
              In Progress
              {acceptedOrders.length > 0 && (
                <Badge className="bg-blue-500 text-white ml-1">
                  {acceptedOrders.length}
                </Badge>
              )}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="available" className="space-y-4">
            {pendingOrders.length === 0 && liveOrders.filter(o => o.rider_status === 'accepted')  ? (
              <Card className="p-12 text-center">
                <div className="flex justify-center mb-4">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center">
                    <Package className="w-8 h-8 text-gray-400" />
                  </div>
                </div>
                <h3 className="text-gray-900 mb-2">No orders available</h3>
                <p className="text-gray-500">New orders will appear here when customers place them</p>
              </Card>
            ) : (
              <div className="grid gap-4">
                {pendingOrders.map((order) => (
                  <OrderCard
                    key={order.id}
                    order={order}
                    onAccept={acceptOrder}
                    onUpdateStatus={updateOrderStatusInSupabase}
                  
                  />
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="inProgress" className="space-y-4">
            {acceptedOrders.length === 0  && liveOrders  ?  (
              <Card className="p-12 text-center">
                <div className="flex justify-center mb-4">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center">
                    <Bike className="w-8 h-8 text-gray-400" />
                  </div>
                </div>
                <h3 className="text-gray-900 mb-2">No active deliveries</h3>
                <p className="text-gray-500">Accept orders from the Available tab to start delivering</p>
              </Card>
            ) : (
              <div className="grid gap-4">
                {acceptedOrders.map((order) => (
                  <OrderCard
                    key={order.id}
                    order={order}
                    onUpdateStatus={updateOrderStatusInSupabase}
                    onCompletedOrder ={updateOrderStatus}


                  />
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      ) : (
        <Card className="p-12 text-center">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center">
              <Bike className="w-8 h-8 text-gray-400" />
            </div>
          </div>
          <h3 className="text-gray-900 mb-2">You're currently offline</h3>
          <p className="text-gray-500">Toggle your availability to start receiving orders</p>
        </Card>
      )}
    </div>
  );
};

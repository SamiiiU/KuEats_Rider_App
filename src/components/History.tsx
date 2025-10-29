import React from 'react';
import { useApp } from '../contexts/AppContext';
import { OrderCard } from './OrderCard';
import { Card } from './ui/card';
import { Package, TrendingUp, DollarSign } from 'lucide-react';

export const History: React.FC = () => {
  const { completedOrders, riderProfile } = useApp();

  // totalEarnings now based on total_amount
  const totalEarnings = completedOrders.reduce((sum, order) => sum + order.total_amount, 0);

  // Compare dates using created_at
  const todayOrders = completedOrders.filter(order => {
    const today = new Date();
    const createdAt = new Date(order.created_at);
    return createdAt.toDateString() === today.toDateString();
  }).length;

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-gray-900 mb-2">Delivery History</h1>
        <p className="text-gray-500">View all your completed deliveries</p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
              <Package className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Total Deliveries</p>
              <h3 className="text-gray-900">{riderProfile?.totalDeliveries ?? completedOrders.length}</h3>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Today's Deliveries</p>
              <h3 className="text-gray-900">{todayOrders}</h3>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div
              className="w-12 h-12 rounded-full flex items-center justify-center"
              style={{ backgroundColor: 'rgba(131, 22, 21, 0.1)' }}
            >
              <DollarSign className="w-6 h-6" style={{ color: '#831615' }} />
            </div>
            <div>
              <p className="text-sm text-gray-500">Session Earnings</p>
              <h3 className="text-green-600">${totalEarnings.toFixed(2)}</h3>
            </div>
          </div>
        </Card>
      </div>

      {/* Completed Orders */}
      <div>
        <h2 className="text-gray-900 mb-4">Completed Orders</h2>
        {completedOrders.length === 0 ? (
          <Card className="p-12 text-center">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center">
                <Package className="w-8 h-8 text-gray-400" />
              </div>
            </div>
            <h3 className="text-gray-900 mb-2">No delivery history yet</h3>
            <p className="text-gray-500">Complete your first delivery to see it here</p>
          </Card>
        ) : (
          <div className="grid gap-4">
            {completedOrders.map((order) => (
              <OrderCard
                key={order.id}
                order={order}
                showActions={false}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

import React from 'react';
import { Card, CardContent, CardFooter, CardHeader } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { MapPin, Navigation, Clock, DollarSign, Package } from 'lucide-react';
import { supabase, Order, MenuItem } from '../lib/supabase';



interface OrderCardProps {
  order: Order;
  onAccept?: (orderId: string) => void;
  onUpdateStatus?: (orderId: string, status: Order['status']) => void;
  showActions?: boolean;
}

const statusColors: Record<Order['status' | 'rider_status'], string> = {
  pending: 'bg-yellow-100 text-yellow-800',
  preparing: 'bg-purple-100 text-purple-800',
  ready: 'bg-blue-100 text-blue-800',
  reviewing: 'bg-gray-100 text-gray-800',
  accepted: 'bg-blue-100 text-blue-800',
  pickedUp: 'bg-indigo-100 text-indigo-800',
  delivered: 'bg-green-100 text-green-800',
  completed: 'bg-green-100 text-green-800',
  cancelled: 'bg-red-100 text-red-800',
};

const statusLabels: Record<Order['status' | 'rider_status'], string> = {
  pending: 'Pending',
  preparing: 'Preparing',
  ready: 'Ready',
  reviewing: 'Reviewing',
  accepted: 'Accepted',
  pickedUp: 'Picked Up',
  delivered: 'Delivered',
  completed: 'Completed',
  cancelled: 'Cancelled',
};

export const OrderCard: React.FC<OrderCardProps> = ({
  order,
  onAccept,
  onUpdateStatus,
  showActions = true,
  onCompletedOrder
}) => {
  const getActionButton = () => {
    if (!showActions) return null;

    if (order.status === 'pending' || order.status === 'preparing' && onAccept) {
      return (
        <Button
          onClick={() => onAccept(order.id)}
          className="w-full hover:opacity-90"
          style={{ backgroundColor: '#831615' }}
        >
          Accept Order
        </Button>
      );
    }

    // Only enable "Mark as Picked Up" if status is 'ready'
    if (order.rider_status === 'accepted' && (order.status === 'ready' || order.status === 'preparing') && onUpdateStatus) {
      const isReady = order.status === 'preparing' ? false : true; 
      return (
        <Button
          onClick={() => onUpdateStatus(order.id, 'pickedUp')}
          className="w-full hover:opacity-90"
          style={{ backgroundColor: '#831615' }}
          disabled={!isReady}
        >
          Mark as Picked Up
        </Button>
      );
    }

    if (order.status === 'pickedUp' && onUpdateStatus) {
      return (
        <Button
          onClick={() => {
            onUpdateStatus(order.id, 'completed')
            onCompletedOrder(order.id, 'completed')
          }}
          className="w-full hover:opacity-90"
          style={{ backgroundColor: '#831615' }}
        >
          Mark as Completed
        </Button>
      );
    }

    






    return null;
  };

  return (
    <Card className="overflow-hidden">
      <CardHeader className="bg-gray-50 pb-3">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-gray-900">{order.customer?.name || 'Unknown Customer'}</h3>
            <p className="text-sm text-gray-500">Order #{order.id}</p>
          </div>
          <Badge className={statusColors[order.status]}>
            {statusLabels[order.status]}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-4 pt-4">
        <div className="flex items-center gap-3">
          <Package className="w-5 h-5 text-gray-400 flex-shrink-0" />
          <div>
            <p className="text-sm text-gray-500">Items</p>
            <ul className="text-gray-900 list-disc ml-4">
              {order.items.map((item, idx) => (
                <li key={idx}>
                  <span key={item}>
                    {item.menuItem.name} (Rs. {item.menuItem.price}) x {item.quantity}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Pickup & Drop Locations */}
        <div className="flex flex-col gap-3 pt-2">
          <div className="flex items-center gap-3">
            <MapPin className="w-5 h-5 text-red-600 flex-shrink-0" />
            <div>
              <p className="text-sm text-gray-500">Pickup Location</p>
              <p className="text-gray-900 font-medium">Mass Com</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Navigation className="w-5 h-5 text-blue-600 flex-shrink-0" />
            <div>
              <p className="text-sm text-gray-500">Drop Location</p>
              <p className="text-gray-900 font-medium">
                {order.customer?.department || 'Unknown Department'}
              </p>
            </div>
          </div>
        </div>


        <div className="flex items-center gap-6 pt-2">
          <div className="flex items-center gap-2">
            <DollarSign className="w-5 h-5 text-green-600" />
            <div>
              <p className="text-sm text-gray-500">Total Amount</p>
              <p className="text-green-600">Rs. {order.total_amount}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-gray-600" />
            <div>
              <p className="text-sm text-gray-500">Placed At</p>
              <p className="text-gray-900">
                {new Date(order.created_at).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>
          </div>
        </div>
      </CardContent>

      {showActions && (
        <CardFooter className="bg-gray-50">
          {getActionButton()}
        </CardFooter>
      )}
    </Card>
  );
};
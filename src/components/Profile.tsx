import React from 'react';
import { useApp } from '../contexts/AppContext';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Badge } from './ui/badge';
import { User, Mail, Phone, Bike, Star, Package, TrendingUp } from 'lucide-react';
import { Separator } from './ui/separator';

export const Profile: React.FC = () => {
  const { riderProfile } = useApp();

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase();
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-gray-900 mb-2">Profile</h1>
        <p className="text-gray-500">Your rider information and statistics</p>
      </div>

      {/* Profile Card */}
      <Card>
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <Avatar className="w-24 h-24">
              <AvatarFallback className="text-white text-2xl" style={{ backgroundColor: '#831615' }}>
                {getInitials(riderProfile.name)}
              </AvatarFallback>
            </Avatar>
          </div>
          <CardTitle className="text-gray-900">{riderProfile.name}</CardTitle>
          <div className="flex items-center justify-center gap-2 mt-2">
            <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
            <span className="text-gray-700">{riderProfile.rating.toFixed(1)}</span>
            <Badge className="bg-green-100 text-green-800 ml-2">Active</Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <Separator />
          
          <div className="space-y-4">
            <h3 className="text-gray-900">Contact Information</h3>
            
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              <Mail className="w-5 h-5 text-gray-400" />
              <div>
                <p className="text-sm text-gray-500">Email</p>
                <p className="text-gray-900">{riderProfile.email}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              <Phone className="w-5 h-5 text-gray-400" />
              <div>
                <p className="text-sm text-gray-500">Phone</p>
                <p className="text-gray-900">{riderProfile.phone}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              <Bike className="w-5 h-5 text-gray-400" />
              <div>
                <p className="text-sm text-gray-500">Vehicle Type</p>
                <p className="text-gray-900">{riderProfile.vehicleType}</p>
              </div>
            </div>
          </div>

          <Separator />

          <div className="space-y-4">
            <h3 className="text-gray-900">Performance Stats</h3>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-lg text-center" style={{ backgroundColor: 'rgba(131, 22, 21, 0.05)' }}>
                <div className="flex justify-center mb-2">
                  <Package className="w-6 h-6" style={{ color: '#831615' }} />
                </div>
                <p className="text-sm text-gray-600">Total Deliveries</p>
                <p className="text-2xl mt-1" style={{ color: '#831615' }}>{riderProfile.totalDeliveries}</p>
              </div>

              <div className="p-4 bg-green-50 rounded-lg text-center">
                <div className="flex justify-center mb-2">
                  <Star className="w-6 h-6 text-green-600" />
                </div>
                <p className="text-sm text-gray-600">Rating</p>
                <p className="text-2xl text-green-600 mt-1">{riderProfile.rating}</p>
              </div>
            </div>
          </div>

          <Separator />

          <div className="p-4 bg-blue-50 rounded-lg">
            <div className="flex items-start gap-3">
              <TrendingUp className="w-5 h-5 text-blue-600 mt-0.5" />
              <div>
                <p className="text-gray-900">Keep up the great work!</p>
                <p className="text-sm text-gray-600 mt-1">
                  You're performing excellently. Complete more deliveries to increase your rating.
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

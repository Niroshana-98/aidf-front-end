import { User, Mail, Phone } from "lucide-react";

export const GuestInfoSection = ({ booking }) => {
  if (!booking.customerName && !booking.customerEmail && !booking.customerPhone) {
    return null;
  }

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 rounded-xl p-5 border border-indigo-200 mb-6">
      <div className="flex items-center text-indigo-700 mb-4">
        <User className="w-5 h-5 mr-2" />
        <span className="text-sm font-semibold uppercase tracking-wide">Guest Information</span>
      </div>
      <div className="space-y-2">
        {booking.customerName && (
          <div className="flex items-center text-gray-700">
            <User className="w-4 h-4 mr-2 text-indigo-600" />
            <span className="text-sm font-medium mr-2">Name:</span>
            <span className="text-sm">{booking.customerName}</span>
          </div>
        )}
        {booking.customerEmail && (
          <div className="flex items-center text-gray-700">
            <Mail className="w-4 h-4 mr-2 text-indigo-600" />
            <span className="text-sm font-medium mr-2">Email:</span>
            <span className="text-sm">{booking.customerEmail}</span>
          </div>
        )}
        {booking.customerPhone && (
          <div className="flex items-center text-gray-700">
            <Phone className="w-4 h-4 mr-2 text-indigo-600" />
            <span className="text-sm font-medium mr-2">Phone:</span>
            <span className="text-sm">{booking.customerPhone}</span>
          </div>
        )}
      </div>
    </div>
  );
};

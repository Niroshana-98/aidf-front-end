import React from "react";
import {
  X,
  Calendar,
  User,
  Mail,
  MapPin,
  DollarSign,
  CreditCard,
  Clock,
  CheckCircle,
  AlertCircle,
  Building2,
  Bed,
  Users,
  ArrowRight,
  Info,
  Phone,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export function BookingDetailsModal({ booking, user, isOpen, onClose }) {
  // Use customer details from booking if available, otherwise fall back to user
  const displayName = booking.customerName || 
    (user?.firstName && user?.lastName ? `${user.firstName} ${user.lastName}` : user?.firstName || "Guest");
  
  const displayEmail = booking.customerEmail || user?.email || "No email provided";
  
  const userInitials = displayName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();

  const userImage =
    user?.imageUrl ||
    `https://api.dicebear.com/7.x/avataaars/svg?seed=${displayName}`;

  const checkInDate = new Date(booking.checkIn);
  const checkOutDate = new Date(booking.checkOut);
  const nights = Math.ceil(
    (checkOutDate - checkInDate) / (1000 * 60 * 60 * 24)
  );

  const isPaid = booking.paymentStatus === "PAID";
  const isUpcoming = new Date(booking.checkIn) > new Date();

  const formatDate = (date) => {
    return date.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto p-0 gap-0">
        {/* Header with Gradient */}
        <DialogHeader className="bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-700 text-white p-6 space-y-3 rounded-t-xl">
          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <DialogTitle className="text-2xl font-bold tracking-tight">
                Booking Details
              </DialogTitle>
              <p className="text-blue-100 text-xs font-mono flex items-center gap-1">
                <Info className="w-3 h-3" />
                ID: {booking._id}
              </p>
            </div>
          </div>

          {/* Status Badges */}
          <div className="flex flex-wrap gap-2 pt-2">
            <Badge
              variant={isPaid ? "default" : "secondary"}
              className={`${
                isPaid
                  ? "bg-green-500 hover:bg-green-600 text-white"
                  : "bg-yellow-500 hover:bg-yellow-600 text-white"
              } px-3 py-1 gap-1.5`}
            >
              {isPaid ? (
                <CheckCircle className="w-3.5 h-3.5" />
              ) : (
                <AlertCircle className="w-3.5 h-3.5" />
              )}
              {booking.paymentStatus}
            </Badge>

            {isUpcoming && (
              <Badge className="bg-white/20 hover:bg-white/30 text-white px-3 py-1 gap-1.5 backdrop-blur-sm">
                <Clock className="w-3.5 h-3.5" />
                Upcoming
              </Badge>
            )}

            <Badge className="bg-white/20 hover:bg-white/30 text-white px-3 py-1 gap-1.5 backdrop-blur-sm">
              <Calendar className="w-3.5 h-3.5" />
              {nights} {nights === 1 ? "Night" : "Nights"}
            </Badge>
          </div>
        </DialogHeader>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Guest Information Card */}
          <div className="group relative overflow-hidden rounded-xl border border-gray-200 bg-gradient-to-br from-gray-50 to-white p-5 transition-all duration-300 hover:shadow-md hover:border-blue-300">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full -mr-16 -mt-16 group-hover:bg-blue-500/10 transition-all duration-300" />
            <div className="relative">
              <div className="flex items-center gap-2 mb-4">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <User className="w-4 h-4 text-blue-600" />
                </div>
                <h3 className="font-semibold text-gray-900">Guest Information</h3>
              </div>

              <div className="flex items-start gap-4">
                <Avatar className="w-16 h-16 border-2 border-white shadow-lg">
                  <AvatarImage src={userImage} alt={displayName} />
                  <AvatarFallback className="bg-gradient-to-br from-blue-500 to-indigo-600 text-white font-semibold">
                    {userInitials}
                  </AvatarFallback>
                </Avatar>

                <div className="flex-1 space-y-2">
                  <p className="font-semibold text-lg text-gray-900">
                    {displayName}
                  </p>
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Mail className="w-4 h-4 text-gray-400" />
                      <span>{displayEmail}</span>
                    </div>
                    {booking.customerPhone && (
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Phone className="w-4 h-4 text-gray-400" />
                        <span>{booking.customerPhone}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Details Card (if payment is completed) */}
          {isPaid && (booking.customerName || booking.customerEmail || booking.customerPhone) && (
            <div className="relative overflow-hidden rounded-xl border border-indigo-200 bg-gradient-to-br from-indigo-50 to-white p-5">
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 rounded-full -mr-16 -mt-16" />
              <div className="relative">
                <div className="flex items-center gap-2 mb-4">
                  <div className="p-2 bg-indigo-100 rounded-lg">
                    <CheckCircle className="w-4 h-4 text-indigo-600" />
                  </div>
                  <h3 className="font-semibold text-gray-900">Verified Contact Details</h3>
                  <Badge className="ml-auto bg-indigo-100 text-indigo-700 hover:bg-indigo-200">
                    From Payment
                  </Badge>
                </div>

                <div className="grid gap-3 sm:grid-cols-1">
                  {booking.customerName && (
                    <div className="flex items-center gap-3 p-3 bg-white rounded-lg border border-indigo-100">
                      <div className="p-2 bg-indigo-50 rounded-lg">
                        <User className="w-4 h-4 text-indigo-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-gray-500 font-medium">Full Name</p>
                        <p className="text-sm font-semibold text-gray-900 truncate">
                          {booking.customerName}
                        </p>
                      </div>
                    </div>
                  )}

                  {booking.customerEmail && (
                    <div className="flex items-center gap-3 p-3 bg-white rounded-lg border border-indigo-100">
                      <div className="p-2 bg-indigo-50 rounded-lg">
                        <Mail className="w-4 h-4 text-indigo-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-gray-500 font-medium">Email Address</p>
                        <p className="text-sm font-semibold text-gray-900 truncate">
                          {booking.customerEmail}
                        </p>
                      </div>
                    </div>
                  )}

                  {booking.customerPhone && (
                    <div className="flex items-center gap-3 p-3 bg-white rounded-lg border border-indigo-100">
                      <div className="p-2 bg-indigo-50 rounded-lg">
                        <Phone className="w-4 h-4 text-indigo-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-gray-500 font-medium">Phone Number</p>
                        <p className="text-sm font-semibold text-gray-900 truncate">
                          {booking.customerPhone}
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-3 p-3 bg-indigo-50 rounded-lg border border-indigo-100">
                  <p className="text-xs text-indigo-700 flex items-center gap-1.5">
                    <Info className="w-3.5 h-3.5" />
                    These details were verified during payment checkout
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Hotel & Room Information */}
          <div className="grid gap-4 sm:grid-cols-2">
            {/* Hotel Details */}
            <div className="group relative overflow-hidden rounded-xl border border-gray-200 bg-gradient-to-br from-purple-50 to-white p-5 transition-all duration-300 hover:shadow-md hover:border-purple-300">
              <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/5 rounded-full -mr-12 -mt-12 group-hover:bg-purple-500/10 transition-all duration-300" />
              <div className="relative space-y-3">
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-purple-100 rounded-lg">
                    <Building2 className="w-4 h-4 text-purple-600" />
                  </div>
                  <h3 className="font-semibold text-gray-900">Hotel</h3>
                </div>

                <div className="space-y-2">
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-gray-400 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-gray-900 leading-tight">
                        {booking.hotelId?.name || "Hotel Name"}
                      </p>
                      <p className="text-xs text-gray-600 mt-0.5">
                        {booking.hotelId?.location || "Location"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Room Details */}
            <div className="group relative overflow-hidden rounded-xl border border-gray-200 bg-gradient-to-br from-green-50 to-white p-5 transition-all duration-300 hover:shadow-md hover:border-green-300">
              <div className="absolute top-0 right-0 w-24 h-24 bg-green-500/5 rounded-full -mr-12 -mt-12 group-hover:bg-green-500/10 transition-all duration-300" />
              <div className="relative space-y-3">
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <Bed className="w-4 h-4 text-green-600" />
                  </div>
                  <h3 className="font-semibold text-gray-900">Room</h3>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Room Number</span>
                    <span className="font-bold text-lg text-gray-900">
                      #{booking.roomNumber}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Users className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-600">
                      {booking.guest} {booking.guest === 1 ? "Guest" : "Guests"}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Stay Duration */}
          <div className="relative overflow-hidden rounded-xl border border-gray-200 bg-gradient-to-br from-blue-50 via-indigo-50 to-white p-6">
            <div className="absolute top-0 right-0 w-40 h-40 bg-blue-500/5 rounded-full -mr-20 -mt-20" />
            <div className="relative">
              <div className="flex items-center gap-2 mb-4">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Calendar className="w-4 h-4 text-blue-600" />
                </div>
                <h3 className="font-semibold text-gray-900">Stay Duration</h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
                {/* Check-in */}
                <div className="bg-white rounded-lg p-4 border border-gray-200 shadow-sm">
                  <p className="text-xs text-gray-500 mb-1 font-medium uppercase tracking-wide">
                    Check-in
                  </p>
                  <p className="font-bold text-gray-900">{formatDate(checkInDate)}</p>
                  <p className="text-xs text-gray-500 mt-1.5">After 2:00 PM</p>
                </div>

                {/* Arrow/Nights */}
                <div className="flex flex-col items-center justify-center">
                  <ArrowRight className="w-5 h-5 text-gray-400 mb-2 hidden sm:block" />
                  <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 py-2 rounded-xl shadow-md">
                    <p className="text-xs font-medium text-center">Total Stay</p>
                    <p className="text-lg font-bold text-center">
                      {nights} {nights === 1 ? "Night" : "Nights"}
                    </p>
                  </div>
                </div>

                {/* Check-out */}
                <div className="bg-white rounded-lg p-4 border border-gray-200 shadow-sm">
                  <p className="text-xs text-gray-500 mb-1 font-medium uppercase tracking-wide">
                    Check-out
                  </p>
                  <p className="font-bold text-gray-900">{formatDate(checkOutDate)}</p>
                  <p className="text-xs text-gray-500 mt-1.5">Before 12:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Payment Information */}
          <div className="relative overflow-hidden rounded-xl border border-gray-200 bg-gradient-to-br from-emerald-50 to-white p-6">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full -mr-16 -mt-16" />
            <div className="relative">
              <div className="flex items-center gap-2 mb-4">
                <div className="p-2 bg-emerald-100 rounded-lg">
                  <DollarSign className="w-4 h-4 text-emerald-600" />
                </div>
                <h3 className="font-semibold text-gray-900">Payment Information</h3>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-200">
                  <span className="text-sm text-gray-600">Payment Method</span>
                  <div className="flex items-center gap-2">
                    <CreditCard className="w-4 h-4 text-gray-400" />
                    <span className="font-semibold text-gray-900">
                      {booking.paymentMethod || "Card"}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-200">
                  <span className="text-sm text-gray-600">Payment Status</span>
                  <Badge
                    variant={isPaid ? "default" : "secondary"}
                    className={isPaid ? "bg-green-500 hover:bg-green-600" : "bg-yellow-500 hover:bg-yellow-600"}
                  >
                    {booking.paymentStatus}
                  </Badge>
                </div>

                <Separator />

                <div className="flex items-center justify-between p-4 bg-gradient-to-r from-emerald-100 to-green-50 rounded-lg">
                  <span className="text-lg font-semibold text-gray-900">
                    Total Amount
                  </span>
                  <span className="text-3xl font-bold text-emerald-600">
                    ${booking.totalAmount?.toFixed(2) || "0.00"}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Booking Metadata */}
          <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
            <h3 className="font-semibold text-gray-900 mb-3 text-sm">
              Booking Details
            </h3>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between items-center py-1">
                <span className="text-gray-600">Booking ID</span>
                <span className="font-mono text-gray-900 bg-white px-2 py-1 rounded border border-gray-200">
                  {booking._id}
                </span>
              </div>
              {booking.createdAt && (
                <div className="flex justify-between items-center py-1">
                  <span className="text-gray-600">Booked On</span>
                  <span className="text-gray-900 font-medium">
                    {new Date(booking.createdAt).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-gradient-to-t from-gray-50 to-white border-t border-gray-200 p-6">
          <button
            onClick={onClose}
            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold py-3 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-[1.02] active:scale-[0.98]"
          >
            Close
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
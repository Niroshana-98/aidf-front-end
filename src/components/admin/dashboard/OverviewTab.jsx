import React, { useState } from "react";
import {
  Calendar,
  Mail,
  User,
  MapPin,
  Eye,
  DollarSign,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { BookingDetailsModal } from "./BookingDetailsModal"; // ✅ adjust import path if needed

export function OverviewTab({ bookings, clerkUsers, isLoading }) {
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const recentBookings = bookings?.slice(0, 4) || [];

  const handleViewClick = (booking) => {
    const user = clerkUsers?.find((u) => u.id === booking.userId);
    setSelectedBooking(booking);
    setSelectedUser(user);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedBooking(null);
    setSelectedUser(null);
  };

  return (
    <div className="w-full flex flex-col lg:flex-row gap-6">
      {/* Recent Bookings Card */}
      <div className="flex-1 bg-gradient-to-br from-white via-slate-50 to-gray-100 backdrop-blur-xl rounded-3xl shadow-lg border border-gray-200 p-8 transition-all hover:shadow-2xl hover:-translate-y-1">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-800 tracking-tight">
              Recent Bookings
            </h2>
            <p className="text-gray-500 text-sm mt-1">
              Monitor the latest guest activity
            </p>
          </div>
        </div>

        {/* Loading Spinner */}
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          </div>
        ) : recentBookings.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {recentBookings.map((booking) => {
              const user = clerkUsers?.find((u) => u.id === booking.userId);
              const userName =
                user?.firstName && user?.lastName
                  ? `${user.firstName} ${user.lastName}`
                  : user?.firstName || "Guest";
              const userImage =
                user?.imageUrl ||
                `https://api.dicebear.com/7.x/avataaars/svg?seed=${userName}`;

              return (
                <div
                  key={booking._id}
                  className="group relative flex flex-col bg-white border border-gray-100 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer hover:border-blue-100 hover:bg-blue-50/30"
                >
                  {/* User Info */}
                  <div className="flex items-center gap-3 mb-4">
                    <img
                      src={userImage}
                      alt={userName}
                      className="w-10 h-10 rounded-full border border-gray-200 shadow-sm"
                    />
                    <div>
                      <h3 className="font-semibold text-gray-800 text-sm">
                        {userName}
                      </h3>
                      <p className="text-xs text-gray-500 flex items-center gap-1">
                        <Mail className="w-3 h-3 text-blue-500" />{" "}
                        {user?.email || "No email"}
                      </p>
                    </div>
                  </div>

                  {/* Booking Info */}
                  <div className="flex justify-between items-center mb-3">
                    <div>
                      <p className="font-medium text-gray-800 text-sm">
                        {booking.hotelId?.name || "Unknown Hotel"}
                      </p>
                      <p className="text-xs text-gray-500 flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-gray-400" />
                        {booking.hotelId?.city || "Unknown City"}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-gray-900 text-base flex items-center justify-end gap-1">
                        <DollarSign className="w-3 h-3 text-emerald-500" />
                        {booking.totalAmount}
                      </p>
                      <p
                        className={`text-xs font-semibold mt-1 ${
                          booking.paymentStatus === "PAID"
                            ? "text-emerald-600"
                            : "text-amber-600"
                        }`}
                      >
                        {booking.paymentStatus}
                      </p>
                    </div>
                  </div>

                  {/* Dates & Guests */}
                  <div className="flex justify-between text-xs text-gray-500 border-t border-gray-100 pt-2">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-gray-400" />
                      {new Date(booking.checkIn).toLocaleDateString()} →{" "}
                      {new Date(booking.checkOut).toLocaleDateString()}
                    </span>
                    <span className="flex items-center gap-1">
                      <User className="w-3 h-3 text-gray-400" />
                      {booking.guest}{" "}
                      {booking.guest === 1 ? "Guest" : "Guests"}
                    </span>
                  </div>

                  {/* View Button */}
                  <div className="mt-4 flex justify-end">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="flex items-center gap-1 text-blue-600 hover:text-blue-700 hover:bg-blue-100/50 rounded-lg transition-colors"
                      onClick={() => handleViewClick(booking)}
                    >
                      <Eye className="w-4 h-4" />
                      View
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-12">
            <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600">No recent bookings</p>
          </div>
        )}
      </div>

      {/* ✅ Booking Details Modal */}
      {selectedBooking && (
        <BookingDetailsModal
          booking={selectedBooking}
          user={selectedUser}
          isOpen={isModalOpen}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
}

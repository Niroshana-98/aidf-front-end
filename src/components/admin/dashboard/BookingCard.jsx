import React, { useState } from "react";
import { Mail, Calendar, User, Eye } from "lucide-react";
import { BookingDetailsModal } from "./BookingDetailsModal";

export function BookingCard({ booking, clerkUsers }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const user = clerkUsers?.find((u) => u.id === booking.userId);
  const userName =
    user?.firstName && user?.lastName
      ? `${user.firstName} ${user.lastName}`
      : user?.firstName || "Guest";
  const userImage =
    user?.imageUrl ||
    `https://api.dicebear.com/7.x/avataaars/svg?seed=${userName}`;

  return (
    <>
      <div className="group relative bg-white border border-gray-200 rounded-xl p-4 hover:shadow-md transition-all duration-200">
        {/* View button */}
        <button 
          onClick={() => setIsModalOpen(true)}
          className="absolute top-3 right-3 p-2 rounded-full hover:bg-gray-100 transition"
        >
          <Eye className="w-4 h-4 text-gray-600 group-hover:text-blue-600" />
        </button>

        {/* User Info */}
        <div className="flex items-center gap-3 mb-3">
          <img
            src={userImage}
            alt={userName}
            className="w-10 h-10 rounded-full border border-gray-200"
          />
          <div>
            <h3 className="font-medium text-gray-900 text-sm">{userName}</h3>
            <p className="text-xs text-gray-500 flex items-center gap-1">
              <Mail className="w-3 h-3" />{" "}
              {user?.email || "No email"}
            </p>
          </div>
        </div>

        {/* Booking Info */}
        <div className="flex justify-between items-center text-sm text-gray-700">
          <div>
            <p className="font-medium">{booking.hotelId?.name || "Hotel"}</p>
            <p className="text-xs text-gray-500">
              Room #{booking.roomNumber || "-"}
            </p>
          </div>
          <div className="text-right">
            <p className="font-semibold text-gray-900">
              ${booking.totalAmount || "0"}
            </p>
            <p
              className={`text-xs font-semibold mt-1 ${
                booking.paymentStatus === "PAID"
                  ? "text-green-600"
                  : "text-yellow-600"
              }`}
            >
              {booking.paymentStatus}
            </p>
          </div>
        </div>

        {/* Date Range */}
        <div className="mt-3 flex items-center gap-2 text-xs text-gray-500">
          <Calendar className="w-3 h-3" />
          {new Date(booking.checkIn).toLocaleDateString()} →{" "}
          {new Date(booking.checkOut).toLocaleDateString()}
        </div>

        {/* Guests */}
        <div className="mt-2 flex items-center gap-1 text-xs text-gray-500">
          <User className="w-3 h-3" />
          {booking.guest} {booking.guest === 1 ? "Guest" : "Guests"}
        </div>
      </div>

      {/* Modal */}
      <BookingDetailsModal
        booking={booking}
        user={user}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}
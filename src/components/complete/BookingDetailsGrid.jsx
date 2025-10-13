import { Calendar, Users, DoorOpen } from "lucide-react";

export const BookingDetailsGrid = ({ booking, checkInDate, checkOutDate, nights }) => (
  <div className="grid md:grid-cols-2 gap-4 mb-6">
    <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-5 border border-blue-200">
      <div className="flex items-center text-blue-700 mb-3">
        <Calendar className="w-5 h-5 mr-2" />
        <span className="text-sm font-semibold uppercase tracking-wide">Check-in</span>
      </div>
      <p className="text-xl font-bold text-gray-900 mb-1">
        {checkInDate.toLocaleDateString("en-US", {
          weekday: "short",
          month: "short",
          day: "numeric",
        })}
      </p>
      <p className="text-sm text-gray-600">After 2:00 PM</p>
    </div>

    <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-5 border border-purple-200">
      <div className="flex items-center text-purple-700 mb-3">
        <Calendar className="w-5 h-5 mr-2" />
        <span className="text-sm font-semibold uppercase tracking-wide">Check-out</span>
      </div>
      <p className="text-xl font-bold text-gray-900 mb-1">
        {checkOutDate.toLocaleDateString("en-US", {
          weekday: "short",
          month: "short",
          day: "numeric",
        })}
      </p>
      <p className="text-sm text-gray-600">Before 11:00 AM</p>
    </div>

    <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-5 border border-green-200">
      <div className="flex items-center text-green-700 mb-3">
        <Users className="w-5 h-5 mr-2" />
        <span className="text-sm font-semibold uppercase tracking-wide">Guests</span>
      </div>
      <p className="text-xl font-bold text-gray-900 mb-1">
        {booking.guest} Guest{booking.guest > 1 ? "s" : ""}
      </p>
      <p className="text-sm text-gray-600">{nights} Night{nights > 1 ? "s" : ""}</p>
    </div>

    <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl p-5 border border-orange-200">
      <div className="flex items-center text-orange-700 mb-3">
        <DoorOpen className="w-5 h-5 mr-2" />
        <span className="text-sm font-semibold uppercase tracking-wide">Room</span>
      </div>
      <p className="text-xl font-bold text-gray-900 mb-1">Room {booking.roomNumber}</p>
      <p className="text-sm text-gray-600">{booking.roomType || "Standard Room"}</p>
    </div>
  </div>
);
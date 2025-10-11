import React, { useState } from "react";
import {
  Search,
  Clock,
  CheckCircle,
  CalendarDays,
  DollarSign,
  Calendar,
} from "lucide-react";
import { BookingCard } from "./BookingCard";

export function BookingsTab({ bookings, clerkUsers, isLoading }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");

  const filterBookings = (bookings, filter) => {
    const now = new Date();
    now.setHours(0, 0, 0, 0);

    switch (filter) {
      case "upcoming":
        return bookings.filter((b) => new Date(b.checkIn) > now);
      case "pending":
        return bookings.filter((b) => b.paymentStatus === "PENDING");
      case "completed":
        return bookings.filter(
          (b) => new Date(b.checkOut) < now && b.paymentStatus === "PAID"
        );
      default:
        return bookings;
    }
  };

  const filteredBookings =
    bookings
      ?.filter((booking) => {
        const user = clerkUsers?.find((u) => u.id === booking.userId);
        const userName =
          user?.firstName && user?.lastName
            ? `${user.firstName} ${user.lastName}`.toLowerCase()
            : user?.firstName?.toLowerCase() || "";
        const userEmail =
          user?.email.toLowerCase() || "";

        const searchLower = searchQuery.toLowerCase();
        const matchesSearch =
          userName.includes(searchLower) ||
          userEmail.includes(searchLower) ||
          booking.hotelId?.name?.toLowerCase().includes(searchLower) ||
          booking.roomNumber?.toString().includes(searchQuery) ||
          booking._id?.toLowerCase().includes(searchLower);

        return matchesSearch;
      })
      .filter((b) => filterBookings([b], activeFilter).length > 0) || [];

  const filterConfig = [
    {
      id: "all",
      label: "All",
      icon: CalendarDays,
      count: filterBookings(bookings || [], "all").length,
    },
    {
      id: "upcoming",
      label: "Upcoming",
      icon: Clock,
      count: filterBookings(bookings || [], "upcoming").length,
    },
    {
      id: "pending",
      label: "Pending",
      icon: DollarSign,
      count: filterBookings(bookings || [], "pending").length,
    },
    {
      id: "completed",
      label: "Completed",
      icon: CheckCircle,
      count: filterBookings(bookings || [], "completed").length,
    },
  ];

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 sm:p-7 mt-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <h2 className="text-xl sm:text-2xl font-semibold text-gray-900">
            Bookings
          </h2>
          <p className="text-gray-500 text-sm">
            Manage, filter, and search all your reservations.
          </p>
        </div>
        <div className="text-sm text-gray-600 bg-gray-100 px-4 py-2 rounded-lg font-medium">
          {filteredBookings.length} total
        </div>
      </div>

      {/* Search Bar */}
      <div className="mb-5">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search by name, email, hotel, or booking ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all"
          />
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2 mb-6">
        {filterConfig.map((filter) => {
          const Icon = filter.icon;
          return (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeFilter === filter.id
                  ? "bg-blue-600 text-white shadow-sm"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              <Icon className="w-4 h-4" />
              {filter.label}
              <span
                className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                  activeFilter === filter.id
                    ? "bg-blue-500 text-white"
                    : "bg-white text-gray-600"
                }`}
              >
                {filter.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Booking Cards */}
      {isLoading ? (
        <div className="flex justify-center py-12">
          <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredBookings.length > 0 ? (
            filteredBookings.map((booking) => (
              <BookingCard
                key={booking._id}
                booking={booking}
                clerkUsers={clerkUsers}
              />
            ))
          ) : (
            <div className="col-span-full text-center py-10 text-gray-500">
              <Calendar className="w-10 h-10 text-gray-300 mx-auto mb-3" />
              <p>No bookings found</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

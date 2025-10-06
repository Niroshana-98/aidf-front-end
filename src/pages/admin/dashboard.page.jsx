import { useState } from "react";
import { Hotel, Users, Calendar, DollarSign } from "lucide-react";
import { useGetAllHotelsQuery, useDeleteHotelMutation } from "@/lib/api";
import toast from "react-hot-toast";
import { DashboardHeader } from "@/components/admin/dashboard/DashboardHeader";
import { StatCard } from "@/components/admin/dashboard/StatsCard";
import { RecentBookings } from "@/components/admin/dashboard/RecentBookings";
import { QuickActions } from "@/components/admin/dashboard/QuickActions";
import { HotelsManagement } from "@/components/admin/dashboard/HotelsManagement";

function AdminDashboard() {
  const [searchQuery, setSearchQuery] = useState("");

  // Fetch hotels from backend
  const { data: hotelsData, isLoading, isError, error } = useGetAllHotelsQuery();
  const [deleteHotel] = useDeleteHotelMutation();

  // Statistics data
  const stats = [
    {
      title: "Total Revenue",
      value: "$45,231",
      icon: DollarSign,
      color: "text-green-500",
      bgColor: "bg-green-500/10",
    },
    {
      title: "Total Bookings",
      value: "2,345",
      icon: Calendar,
      color: "text-blue-500",
      bgColor: "bg-blue-500/10",
    },
    {
      title: "Active Hotels",
      value: hotelsData?.length || "0",
      icon: Hotel,
      color: "text-purple-500",
      bgColor: "bg-purple-500/10",
    },
    {
      title: "Total Guests",
      value: "1,234",
      icon: Users,
      color: "text-orange-500",
      bgColor: "bg-orange-500/10",
    },
  ];

  const recentBookings = [
    {
      id: 1,
      guestName: "John Doe",
      hotelName: "Grand Plaza Hotel",
      checkIn: "2025-10-01",
      checkOut: "2025-10-05",
      status: "confirmed",
      amount: "$450",
    },
    {
      id: 2,
      guestName: "Jane Smith",
      hotelName: "Ocean View Resort",
      checkIn: "2025-10-03",
      checkOut: "2025-10-08",
      status: "pending",
      amount: "$720",
    },
    {
      id: 3,
      guestName: "Mike Johnson",
      hotelName: "Mountain Lodge",
      checkIn: "2025-09-28",
      checkOut: "2025-09-30",
      status: "completed",
      amount: "$350",
    },
    {
      id: 4,
      guestName: "Sarah Williams",
      hotelName: "City Center Hotel",
      checkIn: "2025-10-02",
      checkOut: "2025-10-04",
      status: "cancelled",
      amount: "$280",
    },
  ];

  // Filter hotels based on search
  const filteredHotels = hotelsData?.filter((hotel) =>
    hotel.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    hotel.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
    hotel.city?.toLowerCase().includes(searchQuery.toLowerCase())
  ) || [];

  const handleDeleteHotel = async (hotelId) => {
    try {
      await deleteHotel(hotelId).unwrap();
      toast.success("Hotel deleted successfully");
    } catch (err) {
      toast.error("Failed to delete hotel");
    }
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      confirmed: { variant: "default", className: "bg-green-500" },
      pending: { variant: "secondary", className: "bg-yellow-500" },
      completed: { variant: "outline", className: "bg-blue-500 text-white" },
      cancelled: { variant: "destructive", className: "bg-red-500" },
    };
    return statusConfig[status] || statusConfig.pending;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <DashboardHeader />

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <StatCard key={index} stat={stat} />
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <RecentBookings 
            bookings={recentBookings} 
            getStatusBadge={getStatusBadge}
          />
          <QuickActions />
        </div>

        <HotelsManagement
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          isLoading={isLoading}
          isError={isError}
          error={error}
          hotels={filteredHotels}
          onDeleteHotel={handleDeleteHotel}
        />
      </div>
    </div>
  );
}

export default AdminDashboard;
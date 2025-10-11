import { useState } from "react";
import { Hotel, Users, Calendar, DollarSign, CalendarDays } from "lucide-react";
import { 
  useGetAllHotelsQuery, 
  useDeleteHotelMutation, 
  useGetAllClerkUsersQuery,
  useGetAdminStatsQuery,
  useGetAllBookingsQuery,
} from "@/lib/api";
import toast from "react-hot-toast";
import { DashboardHeader } from "@/components/admin/dashboard/DashboardHeader";
import { StatCard } from "@/components/admin/dashboard/StatsCard";
import { RecentBookings } from "@/components/admin/dashboard/RecentBookings";
import { QuickActions } from "@/components/admin/dashboard/QuickActions";
import { HotelsManagement } from "@/components/admin/dashboard/HotelsManagement";
import { UsersManagement } from "@/components/admin/dashboard/UsersManagement";
import { OverviewTab } from '@/components/admin/dashboard/OverviewTab';
import { BookingsTab } from '@/components/admin/dashboard/BookingsTab';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

function AdminDashboard() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("overview");

  // Fetch data from backend
  const { data: hotelsData, isLoading: hotelsLoading, isError, error } = useGetAllHotelsQuery();
  const { data: clerkUsers, isLoading: usersLoading } = useGetAllClerkUsersQuery();
  const { data: statsData, isLoading: statsLoading } = useGetAdminStatsQuery();
  const { data: bookingsData, isLoading: bookingsLoading } = useGetAllBookingsQuery();
  const [deleteHotel] = useDeleteHotelMutation();


  // Statistics data with real values from backend
  const stats = [
    {
      title: "Total Revenue",
      value: statsLoading ? "..." : `$${statsData?.totalRevenue?.toLocaleString() || "0"}`,
      icon: DollarSign,
      color: "text-green-500",
      bgColor: "bg-green-500/10",
    },
    {
      title: "Paid Bookings",
      value: statsLoading ? "..." : (statsData?.paidBookingsCount?.toLocaleString() || "0"),
      icon: Calendar,
      color: "text-blue-500",
      bgColor: "bg-blue-500/10",
    },
    {
      title: "Active Hotels",
      value: hotelsLoading ? "..." : (hotelsData?.length || "0"),
      icon: Hotel,
      color: "text-purple-500",
      bgColor: "bg-purple-500/10",
    },
    {
      title: "Registered Guests",
      value: usersLoading ? "..." : (clerkUsers?.length || "0"),
      icon: Users,
      color: "text-orange-500",
      bgColor: "bg-orange-500/10",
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
      PAID: { variant: "default", className: "bg-green-500" },
      PENDING: { variant: "secondary", className: "bg-yellow-500" },
      confirmed: { variant: "default", className: "bg-green-500" },
      pending: { variant: "secondary", className: "bg-yellow-500" },
      completed: { variant: "outline", className: "bg-blue-500 text-white" },
      cancelled: { variant: "destructive", className: "bg-red-500" },
    };
    return statusConfig[status] || statusConfig.PENDING;
  };

  // Transform bookings data to match the expected format
  const recentBookings = bookingsData?.slice(0, 4).map((booking) => ({
    id: booking._id,
    guestName: "Guest", // You can add userName field to booking model if needed
    hotelName: booking.hotelId?.name || "Unknown Hotel",
    checkIn: new Date(booking.checkIn).toLocaleDateString(),
    checkOut: new Date(booking.checkOut).toLocaleDateString(),
    status: booking.paymentStatus || "PENDING",
    amount: `$${booking.totalAmount || 0}`,
  })) || [];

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

        {/* Navigation Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4 lg:w-auto lg:inline-grid bg-white p-1 rounded-lg shadow-sm">
            <TabsTrigger 
              value="overview" 
              className="data-[state=active]:bg-blue-500 data-[state=active]:text-white"
            >
              <Calendar className="w-4 h-4 mr-2" />
              Overview
            </TabsTrigger>
            <TabsTrigger 
              value="hotels"
              className="data-[state=active]:bg-purple-500 data-[state=active]:text-white"
            >
              <Hotel className="w-4 h-4 mr-2" />
              Hotels
            </TabsTrigger>
            <TabsTrigger 
              value="bookings"
              className="data-[state=active]:bg-blue-500 data-[state=active]:text-white"
            >
              <Calendar className="w-4 h-4 mr-2" />
              Bookings
            </TabsTrigger>
            <TabsTrigger 
              value="users"
              className="data-[state=active]:bg-orange-500 data-[state=active]:text-white"
            >
              <Users className="w-4 h-4 mr-2" />
              Users
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="mt-2">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Left side — OverviewTab */}
              <div className="lg:col-span-2">
                <OverviewTab 
                  bookings={bookingsData}
                  clerkUsers={clerkUsers}
                  isLoading={bookingsLoading}
                />
              </div>

              {/* Right side — QuickActions */}
              <div>
                <QuickActions />
              </div>
            </div>
          </TabsContent>




          {/* Hotels Management Tab */}
          <TabsContent value="hotels" className="mt-6">
            <HotelsManagement
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              isLoading={hotelsLoading}
              isError={isError}
              error={error}
              hotels={filteredHotels}
              onDeleteHotel={handleDeleteHotel}
            />
          </TabsContent>

          {/* Bookings Management Tab */}
          <TabsContent value="bookings" className="mt-6">
            <BookingsTab 
              bookings={bookingsData}
              clerkUsers={clerkUsers}
              isLoading={bookingsLoading}
            />
          </TabsContent>

          {/* Users Management Tab */}
          <TabsContent value="users" className="mt-6">
            <UsersManagement usersData={clerkUsers} isLoading={usersLoading} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

export default AdminDashboard;
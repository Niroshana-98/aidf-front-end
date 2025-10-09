import { useState } from "react";
import { Hotel, Users, Calendar, DollarSign, Search } from "lucide-react";
import { 
  useGetAllHotelsQuery, 
  useDeleteHotelMutation, 
  useGetAllClerkUsersQuery,
  useGetAdminStatsQuery,
  useGetAllBookingsQuery
} from "@/lib/api";
import toast from "react-hot-toast";
import { DashboardHeader } from "@/components/admin/dashboard/DashboardHeader";
import { StatCard } from "@/components/admin/dashboard/StatsCard";
import { RecentBookings } from "@/components/admin/dashboard/RecentBookings";
import { QuickActions } from "@/components/admin/dashboard/QuickActions";
import { HotelsManagement } from "@/components/admin/dashboard/HotelsManagement";
import { UsersManagement } from "@/components/admin/dashboard/UsersManagement";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

function AdminDashboard() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("overview");

  // Fetch data from backend
  const { data: hotelsData, isLoading: hotelsLoading, isError, error } = useGetAllHotelsQuery();
  const { data: usersData, isLoading: usersLoading } = useGetAllClerkUsersQuery();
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
      title: "Total Bookings",
      value: statsLoading ? "..." : (statsData?.totalBookings?.toLocaleString() || "0"),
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
      value: usersLoading ? "..." : (usersData?.length || "0"),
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
      confirmed: { variant: "default", className: "bg-green-500" },
      pending: { variant: "secondary", className: "bg-yellow-500" },
      completed: { variant: "outline", className: "bg-blue-500 text-white" },
      cancelled: { variant: "destructive", className: "bg-red-500" },
      paid: { variant: "default", className: "bg-green-500" },
    };
    return statusConfig[status] || statusConfig.pending;
  };

  // Transform bookings data to match the expected format
  const recentBookings = bookingsData?.slice(0, 4).map((booking) => ({
    id: booking._id,
    guestName: booking.userName || "Unknown Guest",
    hotelName: booking.hotelId?.name || "Unknown Hotel",
    checkIn: new Date(booking.checkIn).toLocaleDateString(),
    checkOut: new Date(booking.checkOut).toLocaleDateString(),
    status: booking.status || "pending",
    amount: `$${booking.totalPrice || 0}`,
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

        {/* Tabbed Navigation */}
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
          <TabsContent value="overview" className="space-y-6 mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <RecentBookings 
                bookings={recentBookings} 
                getStatusBadge={getStatusBadge}
                isLoading={bookingsLoading}
              />
              <QuickActions />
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
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">Bookings Management</h2>
                  <p className="text-gray-600 mt-1">View and manage all hotel bookings</p>
                </div>
                <div className="bg-blue-100 text-blue-800 px-4 py-2 rounded-lg font-semibold">
                  {bookingsData?.length || 0} Bookings
                </div>
              </div>
              
              {bookingsLoading ? (
                <div className="flex items-center justify-center py-12">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                </div>
              ) : (
                <div className="space-y-4">
                  {bookingsData && bookingsData.length > 0 ? (
                    bookingsData.map((booking) => (
                      <div 
                        key={booking._id}
                        className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                      >
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="font-semibold text-gray-900">{booking.userName || "Unknown Guest"}</h3>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                              booking.status === 'paid' || booking.status === 'confirmed' ? 'bg-green-100 text-green-700' :
                              booking.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                              booking.status === 'completed' ? 'bg-blue-100 text-blue-700' :
                              'bg-red-100 text-red-700'
                            }`}>
                              {booking.status}
                            </span>
                          </div>
                          <p className="text-sm text-gray-600">{booking.hotelId?.name || "Unknown Hotel"}</p>
                          <p className="text-xs text-gray-500 mt-1">
                            {new Date(booking.checkIn).toLocaleDateString()} to {new Date(booking.checkOut).toLocaleDateString()}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-gray-900">${booking.totalPrice || 0}</p>
                          <p className="text-xs text-gray-500">{booking.numberOfGuests} guests</p>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-12">
                      <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-600">No bookings found</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </TabsContent>

          {/* Users Management Tab */}
          <TabsContent value="users" className="mt-6">
            <UsersManagement usersData={usersData} isLoading={usersLoading} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

export default AdminDashboard;
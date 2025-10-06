"use client"

import { useUser } from '@clerk/clerk-react';
import { Loader2, User, Calendar, CreditCard, Settings, MapPin, Hotel, Clock, Mail, Phone, Bell, Shield, LogOut, Edit, ChevronRight, Package, Star } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { useState } from "react"

const mockBookings = [
  {
    id: "1",
    hotelName: "Seaside Resort & Spa",
    location: "Miami Beach, FL",
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400",
    checkIn: "2025-06-15",
    checkOut: "2025-06-18",
    roomNumber: "305",
    paymentStatus: "PAID",
    totalAmount: 1245.0,
    bookingDate: "2025-05-20T14:30:00",
    nights: 3,
    status: "upcoming"
  },
  {
    id: "2",
    hotelName: "Mountain View Lodge",
    location: "Aspen, CO",
    image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=400",
    checkIn: "2025-07-10",
    checkOut: "2025-07-14",
    roomNumber: "201",
    paymentStatus: "PENDING",
    totalAmount: 1680.0,
    bookingDate: "2025-06-01T10:15:00",
    nights: 4,
    status: "upcoming"
  },
  {
    id: "3",
    hotelName: "Downtown Boutique Hotel",
    location: "New York, NY",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400",
    checkIn: "2025-05-01",
    checkOut: "2025-05-03",
    roomNumber: "1204",
    paymentStatus: "PAID",
    totalAmount: 890.0,
    bookingDate: "2025-04-10T16:45:00",
    nights: 2,
    status: "completed"
  },
]

export default function ProfilePage() {
  const { user, isLoaded } = useUser()
  const [filter, setFilter] = useState("all")

  const filteredBookings = mockBookings.filter((booking) => {
    if (filter === "all") return true
    if (filter === "upcoming") return booking.status === "upcoming"
    if (filter === "completed") return booking.status === "completed"
    return booking.paymentStatus.toLowerCase() === filter
  })

  const stats = {
    totalBookings: mockBookings.length,
    upcomingBookings: mockBookings.filter(b => b.status === "upcoming").length,
    completedBookings: mockBookings.filter(b => b.status === "completed").length,
    totalSpent: mockBookings.reduce((sum, b) => sum + b.totalAmount, 0)
  }

  if (!isLoaded) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
      </div>
    )
  }

  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <Card className="w-full max-w-md shadow-lg">
          <CardHeader>
            <CardTitle>Please Sign In</CardTitle>
            <CardDescription>You need to be signed in to view your profile</CardDescription>
          </CardHeader>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="relative bg-gradient-to-r from-blue-600 to-purple-600 pb-32 pt-8">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="container relative mx-auto px-4">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold text-white">My Profile</h1>
            <Button variant="ghost" className="text-white hover:bg-white/20">
              <LogOut className="mr-2 h-4 w-4" />
              Sign Out
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 pb-12">
        <div className="grid gap-6 lg:grid-cols-[320px_1fr] relative -mt-24">
          <aside className="space-y-6">
            <Card className="shadow-xl border-0">
              <CardContent className="pt-6">
                <div className="flex flex-col items-center text-center">
                  <div className="relative">
                    <Avatar className="h-24 w-24 border-4 border-white shadow-lg">
                      <AvatarImage src={user.imageUrl} alt={user.fullName || "User"} />
                      <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-500 text-xl text-white">
                        {user.firstName?.[0]}{user.lastName?.[0]}
                      </AvatarFallback>
                    </Avatar>
                    <Button size="icon" className="absolute -bottom-1 -right-1 h-8 w-8 rounded-full shadow-lg">
                      <Edit className="h-3 w-3" />
                    </Button>
                  </div>
                  <h2 className="mt-4 text-xl font-bold">{user.fullName || "Guest User"}</h2>
                  {user.primaryEmailAddress?.emailAddress && (
                    <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                      <Mail className="h-3 w-3" />
                      {user.primaryEmailAddress.emailAddress}
                    </p>
                  )}
                  <Badge className="mt-3 bg-gradient-to-r from-blue-600 to-purple-600 border-0">
                    <Star className="mr-1 h-3 w-3" />
                    Premium Member
                  </Badge>
                  <Separator className="my-4" />
                  <div className="w-full space-y-2 text-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        Member since
                      </span>
                      <span className="font-semibold">
                        {user.createdAt ? new Date(user.createdAt).toLocaleDateString("en-US", {month: "short", year: "numeric"}) : "Recent"}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground flex items-center gap-2">
                        <Hotel className="h-4 w-4" />
                        Total bookings
                      </span>
                      <span className="font-semibold">{stats.totalBookings}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground flex items-center gap-2">
                        <CreditCard className="h-4 w-4" />
                        Total spent
                      </span>
                      <span className="font-semibold">${stats.totalSpent.toFixed(0)}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-lg border-0 hidden lg:block">
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Quick Stats</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-lg bg-blue-50 p-3 text-center">
                    <div className="text-2xl font-bold text-blue-600">{stats.upcomingBookings}</div>
                    <div className="text-xs text-muted-foreground">Upcoming</div>
                  </div>
                  <div className="rounded-lg bg-green-50 p-3 text-center">
                    <div className="text-2xl font-bold text-green-600">{stats.completedBookings}</div>
                    <div className="text-xs text-muted-foreground">Completed</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-lg border-0 hidden lg:block">
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-1">
                <Button variant="ghost" className="w-full justify-between h-9">
                  <span className="flex items-center gap-2 text-sm">
                    <User className="h-4 w-4" />
                    Edit Profile
                  </span>
                  <ChevronRight className="h-4 w-4" />
                </Button>
                <Button variant="ghost" className="w-full justify-between h-9">
                  <span className="flex items-center gap-2 text-sm">
                    <Bell className="h-4 w-4" />
                    Notifications
                  </span>
                  <ChevronRight className="h-4 w-4" />
                </Button>
                <Button variant="ghost" className="w-full justify-between h-9">
                  <span className="flex items-center gap-2 text-sm">
                    <Shield className="h-4 w-4" />
                    Security
                  </span>
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          </aside>

          <main className="space-y-6">
            <Tabs defaultValue="overview" className="w-full">
              <Card className="shadow-lg border-0 mb-6">
                <CardContent className="p-2">
                  <TabsList className="grid w-full grid-cols-4 h-auto bg-transparent gap-1">
                    <TabsTrigger value="overview" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white flex items-center gap-2 py-2">
                      <Package className="h-4 w-4" />
                      <span className="hidden sm:inline">Overview</span>
                    </TabsTrigger>
                    <TabsTrigger value="bookings" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white flex items-center gap-2 py-2">
                      <Hotel className="h-4 w-4" />
                      <span className="hidden sm:inline">Bookings</span>
                    </TabsTrigger>
                    <TabsTrigger value="profile" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white flex items-center gap-2 py-2">
                      <User className="h-4 w-4" />
                      <span className="hidden sm:inline">Profile</span>
                    </TabsTrigger>
                    <TabsTrigger value="settings" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white flex items-center gap-2 py-2">
                      <Settings className="h-4 w-4" />
                      <span className="hidden sm:inline">Settings</span>
                    </TabsTrigger>
                  </TabsList>
                </CardContent>
              </Card>

              <TabsContent value="overview" className="mt-0 space-y-6">
                <Card className="shadow-lg border-0">
                  <CardHeader>
                    <CardTitle>Welcome back, {user.firstName}!</CardTitle>
                    <CardDescription>Here's what's happening with your bookings</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4 md:grid-cols-2">
                      {mockBookings.filter(b => b.status === "upcoming").slice(0, 2).map((booking) => (
                        <div key={booking.id} className="rounded-lg border bg-card p-4 hover:shadow-md transition-shadow">
                          <div className="flex gap-3">
                            <img src={booking.image} alt={booking.hotelName} className="h-16 w-16 rounded-lg object-cover" />
                            <div className="flex-1 min-w-0">
                              <h4 className="font-semibold text-sm truncate">{booking.hotelName}</h4>
                              <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                                <MapPin className="h-3 w-3" />
                                {booking.location}
                              </p>
                              <div className="flex items-center gap-3 mt-2 text-xs">
                                <span className="flex items-center gap-1">
                                  <Calendar className="h-3 w-3" />
                                  {new Date(booking.checkIn).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                                </span>
                                <Badge variant="secondary" className="text-xs">{booking.nights}N</Badge>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <div className="grid gap-4 sm:grid-cols-3">
                  <Card className="shadow-lg border-0">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm">Booking Stats</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-3xl font-bold text-blue-600">{stats.totalBookings}</div>
                      <p className="text-xs text-muted-foreground mt-1">Total Reservations</p>
                    </CardContent>
                  </Card>
                  <Card className="shadow-lg border-0">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm">Total Spent</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-3xl font-bold text-green-600">${stats.totalSpent.toFixed(0)}</div>
                      <p className="text-xs text-muted-foreground mt-1">All time expenses</p>
                    </CardContent>
                  </Card>
                  <Card className="shadow-lg border-0">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm">Pending</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-3xl font-bold text-orange-600">{mockBookings.filter(b => b.paymentStatus === "PENDING").length}</div>
                      <p className="text-xs text-muted-foreground mt-1">Awaiting payment</p>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="bookings" className="mt-0">
                <Card className="shadow-lg border-0">
                  <CardHeader>
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                      <div>
                        <CardTitle>Your Bookings</CardTitle>
                        <CardDescription>Manage and view your hotel reservations</CardDescription>
                      </div>
                      <div className="flex gap-2 flex-wrap">
                        <Button variant={filter === "all" ? "default" : "outline"} size="sm" onClick={() => setFilter("all")} className={filter === "all" ? "bg-blue-600" : ""}>All</Button>
                        <Button variant={filter === "upcoming" ? "default" : "outline"} size="sm" onClick={() => setFilter("upcoming")} className={filter === "upcoming" ? "bg-blue-600" : ""}>Upcoming</Button>
                        <Button variant={filter === "completed" ? "default" : "outline"} size="sm" onClick={() => setFilter("completed")} className={filter === "completed" ? "bg-blue-600" : ""}>Completed</Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    {filteredBookings.length === 0 ? (
                      <div className="flex flex-col items-center justify-center py-12">
                        <Hotel className="h-16 w-16 text-muted-foreground/40" />
                        <h3 className="mt-4 text-lg font-semibold">No bookings found</h3>
                        <p className="mt-2 text-center text-sm text-muted-foreground max-w-sm">{filter === "all" ? "You haven't made any bookings yet. Start exploring amazing hotels!" : `No ${filter} bookings found. Try a different filter.`}</p>
                        <Button className="mt-6 bg-blue-600">Browse Hotels</Button>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {filteredBookings.map((booking) => (
                          <div key={booking.id} className="rounded-lg border overflow-hidden hover:shadow-lg transition-shadow">
                            <div className="flex flex-col sm:flex-row">
                              <div className="relative h-48 sm:h-auto sm:w-48">
                                <img src={booking.image} alt={booking.hotelName} className="h-full w-full object-cover" />
                              </div>
                              <div className="flex-1 p-4">
                                <div className="flex items-start justify-between gap-2 mb-3">
                                  <div className="flex-1 min-w-0">
                                    <h3 className="text-lg font-semibold truncate">{booking.hotelName}</h3>
                                    <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                                      <MapPin className="h-3 w-3" />
                                      {booking.location}
                                    </p>
                                  </div>
                                  <Badge className={`${booking.paymentStatus === "PAID" ? "bg-green-600" : "bg-orange-500"} text-white`}>{booking.paymentStatus}</Badge>
                                </div>
                                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
                                  <div className="flex items-center gap-2">
                                    <Calendar className="h-4 w-4 text-muted-foreground" />
                                    <div>
                                      <p className="font-medium text-xs">Check-in</p>
                                      <p className="text-muted-foreground text-xs">{new Date(booking.checkIn).toLocaleDateString("en-US", {month: "short", day: "numeric"})}</p>
                                    </div>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <Calendar className="h-4 w-4 text-muted-foreground" />
                                    <div>
                                      <p className="font-medium text-xs">Check-out</p>
                                      <p className="text-muted-foreground text-xs">{new Date(booking.checkOut).toLocaleDateString("en-US", {month: "short", day: "numeric"})}</p>
                                    </div>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <Hotel className="h-4 w-4 text-muted-foreground" />
                                    <div>
                                      <p className="font-medium text-xs">Room</p>
                                      <p className="text-muted-foreground text-xs">#{booking.roomNumber}</p>
                                    </div>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <Clock className="h-4 w-4 text-muted-foreground" />
                                    <div>
                                      <p className="font-medium text-xs">Duration</p>
                                      <p className="text-muted-foreground text-xs">{booking.nights} nights</p>
                                    </div>
                                  </div>
                                </div>
                                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-3 border-t">
                                  <div className="flex items-baseline gap-2">
                                    <span className="text-sm text-muted-foreground">Total:</span>
                                    <span className="text-2xl font-bold text-blue-600">${booking.totalAmount.toFixed(2)}</span>
                                  </div>
                                  <div className="flex gap-2">
                                    <Button variant="outline" size="sm">View Details</Button>
                                    {booking.paymentStatus === "PENDING" && <Button size="sm" className="bg-blue-600">Pay Now</Button>}
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="profile" className="mt-0 space-y-6">
                <Card className="shadow-lg border-0">
                  <CardHeader>
                    <CardTitle>Personal Information</CardTitle>
                    <CardDescription>Your account details and contact information</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-2">
                        <label className="text-sm font-medium flex items-center gap-2"><User className="h-4 w-4 text-muted-foreground" />First Name</label>
                        <div className="rounded-lg border bg-muted/50 p-3"><p className="text-sm font-medium">{user.firstName || "Not set"}</p></div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium flex items-center gap-2"><User className="h-4 w-4 text-muted-foreground" />Last Name</label>
                        <div className="rounded-lg border bg-muted/50 p-3"><p className="text-sm font-medium">{user.lastName || "Not set"}</p></div>
                      </div>
                      <div className="space-y-2 sm:col-span-2">
                        <label className="text-sm font-medium flex items-center gap-2"><Mail className="h-4 w-4 text-muted-foreground" />Email Address</label>
                        <div className="rounded-lg border bg-muted/50 p-3"><p className="text-sm font-medium">{user.primaryEmailAddress?.emailAddress}</p></div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium flex items-center gap-2"><Phone className="h-4 w-4 text-muted-foreground" />Phone Number</label>
                        <div className="rounded-lg border bg-muted/50 p-3"><p className="text-sm text-muted-foreground">Not provided</p></div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium flex items-center gap-2"><Calendar className="h-4 w-4 text-muted-foreground" />Date of Birth</label>
                        <div className="rounded-lg border bg-muted/50 p-3"><p className="text-sm text-muted-foreground">Not provided</p></div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button className="bg-blue-600"><Edit className="mr-2 h-4 w-4" />Edit Profile</Button>
                      <Button variant="outline">Cancel</Button>
                    </div>
                  </CardContent>
                </Card>
                <Card className="shadow-lg border-0">
                  <CardHeader>
                    <CardTitle>Address Information</CardTitle>
                    <CardDescription>Manage your billing and shipping addresses</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="rounded-lg border bg-muted/50 p-4">
                      <p className="text-sm font-medium mb-2">Primary Address</p>
                      <p className="text-sm text-muted-foreground">No address added yet</p>
                    </div>
                    <Button variant="outline" className="w-full"><MapPin className="mr-2 h-4 w-4" />Add Address</Button>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="settings" className="mt-0 space-y-6">
                <Card className="shadow-lg border-0">
                  <CardHeader>
                    <CardTitle>Notification Preferences</CardTitle>
                    <CardDescription>Manage how you receive updates and notifications</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center justify-between rounded-lg border p-4">
                      <div className="flex items-center gap-3">
                        <Bell className="h-5 w-5 text-muted-foreground" />
                        <div>
                          <p className="text-sm font-medium">Email Notifications</p>
                          <p className="text-xs text-muted-foreground">Receive booking confirmations and updates</p>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">Configure</Button>
                    </div>
                    <div className="flex items-center justify-between rounded-lg border p-4">
                      <div className="flex items-center gap-3">
                        <Mail className="h-5 w-5 text-muted-foreground" />
                        <div>
                          <p className="text-sm font-medium">Marketing Communications</p>
                          <p className="text-xs text-muted-foreground">Get special offers and promotions</p>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">Configure</Button>
                    </div>
                    <div className="flex items-center justify-between rounded-lg border p-4">
                      <div className="flex items-center gap-3">
                        <Phone className="h-5 w-5 text-muted-foreground" />
                        <div>
                          <p className="text-sm font-medium">SMS Notifications</p>
                          <p className="text-xs text-muted-foreground">Receive text message updates</p>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">Configure</Button>
                    </div>
                  </CardContent>
                </Card>
                <Card className="shadow-lg border-0">
                  <CardHeader>
                    <CardTitle>Security Settings</CardTitle>
                    <CardDescription>Manage your account security and privacy</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center justify-between rounded-lg border p-4">
                      <div className="flex items-center gap-3">
                        <Shield className="h-5 w-5 text-muted-foreground" />
                        <div>
                          <p className="text-sm font-medium">Two-Factor Authentication</p>
                          <p className="text-xs text-muted-foreground">Add an extra layer of security</p>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">Enable</Button>
                    </div>
                    <div className="flex items-center justify-between rounded-lg border p-4">
                      <div className="flex items-center gap-3">
                        <Settings className="h-5 w-5 text-muted-foreground" />
                        <div>
                          <p className="text-sm font-medium">Change Password</p>
                          <p className="text-xs text-muted-foreground">Update your account password</p>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">Change</Button>
                    </div>
                  </CardContent>
                </Card>
                <Card className="shadow-lg border-destructive/50">
                  <CardHeader>
                    <CardTitle className="text-destructive">Danger Zone</CardTitle>
                    <CardDescription>Irreversible account actions</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="rounded-lg border border-destructive/50 bg-destructive/5 p-4">
                      <p className="text-sm font-medium mb-2">Delete Account</p>
                      <p className="text-xs text-muted-foreground mb-4">Once you delete your account, there is no going back. Please be certain.</p>
                      <Button variant="destructive" size="sm">Delete My Account</Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </main>
        </div>
      </div>
    </div>
  )
}
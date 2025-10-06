"use client"

import { useUser } from '@clerk/clerk-react';
import { Loader2, User, Calendar, CreditCard, Settings, MapPin, Hotel, Clock } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { useState } from "react"

// Mock booking data - replace with actual API call
const mockBookings = [
  {
    id: "1",
    hotelName: "Seaside Resort & Spa",
    location: "Miami Beach, FL",
    image: "/luxury-beach-resort.png",
    checkIn: "2025-06-15",
    checkOut: "2025-06-18",
    roomNumber: "305",
    paymentStatus: "PAID",
    totalAmount: 1245.0,
    bookingDate: "2025-05-20T14:30:00",
    nights: 3,
  },
  {
    id: "2",
    hotelName: "Mountain View Lodge",
    location: "Aspen, CO",
    image: "/mountain-lodge-hotel.png",
    checkIn: "2025-07-10",
    checkOut: "2025-07-14",
    roomNumber: "201",
    paymentStatus: "PENDING",
    totalAmount: 1680.0,
    bookingDate: "2025-06-01T10:15:00",
    nights: 4,
  },
  {
    id: "3",
    hotelName: "Downtown Boutique Hotel",
    location: "New York, NY",
    image: "/boutique-hotel-interior.jpg",
    checkIn: "2025-05-01",
    checkOut: "2025-05-03",
    roomNumber: "1204",
    paymentStatus: "PAID",
    totalAmount: 890.0,
    bookingDate: "2025-04-10T16:45:00",
    nights: 2,
  },
]

export default function ProfilePage() {
  const { user, isLoaded } = useUser()
  const [filter, setFilter] = useState("all")

  const filteredBookings = mockBookings.filter((booking) => {
    if (filter === "all") return true
    return booking.paymentStatus.toLowerCase() === filter
  })

  if (!isLoaded) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Please Sign In</CardTitle>
            <CardDescription>You need to be signed in to view your profile</CardDescription>
          </CardHeader>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-3xl font-semibold text-balance">Account</h1>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid gap-8 lg:grid-cols-[300px_1fr]">
          {/* Sidebar - Profile Card */}
          <aside>
            <Card className="sticky top-8">
              <CardContent className="pt-6">
                <div className="flex flex-col items-center text-center">
                  <Avatar className="h-24 w-24 border-2 border-primary/20">
                    <AvatarImage src={user.imageUrl || "/placeholder.svg"} alt={user.fullName || "User"} />
                    <AvatarFallback className="bg-primary/10 text-2xl">
                      {user.firstName?.[0]}
                      {user.lastName?.[0]}
                    </AvatarFallback>
                  </Avatar>

                  <h2 className="mt-4 text-xl font-semibold">{user.fullName || "Guest User"}</h2>

                  <p className="text-sm text-muted-foreground">{user.primaryEmailAddress?.emailAddress}</p>

                  <Separator className="my-4" />

                  <div className="w-full space-y-2">
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <span className="text-muted-foreground">Member since</span>
                      <span className="ml-auto font-medium">
                        {new Date(user.createdAt || Date.now()).toLocaleDateString("en-US", {
                          month: "short",
                          year: "numeric",
                        })}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-sm">
                      <Hotel className="h-4 w-4 text-muted-foreground" />
                      <span className="text-muted-foreground">Total bookings</span>
                      <span className="ml-auto font-medium">{mockBookings.length}</span>
                    </div>
                  </div>

                  <Button className="mt-6 w-full bg-transparent" variant="outline">
                    <Settings className="mr-2 h-4 w-4" />
                    Edit Profile
                  </Button>
                </div>
              </CardContent>
            </Card>
          </aside>

          {/* Main Content */}
          <main>
            <Tabs defaultValue="bookings" className="w-full">
              <TabsList className="grid w-full max-w-md grid-cols-2">
                <TabsTrigger value="bookings">Booking History</TabsTrigger>
                <TabsTrigger value="settings">Settings</TabsTrigger>
              </TabsList>

              {/* Booking History Tab */}
              <TabsContent value="bookings" className="mt-6 space-y-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h2 className="text-2xl font-semibold text-balance">Your Bookings</h2>
                    <p className="text-sm text-muted-foreground">Manage and view your hotel reservations</p>
                  </div>

                  <div className="flex gap-2">
                    <Button
                      variant={filter === "all" ? "default" : "outline"}
                      size="sm"
                      onClick={() => setFilter("all")}
                    >
                      All
                    </Button>
                    <Button
                      variant={filter === "paid" ? "default" : "outline"}
                      size="sm"
                      onClick={() => setFilter("paid")}
                    >
                      Paid
                    </Button>
                    <Button
                      variant={filter === "pending" ? "default" : "outline"}
                      size="sm"
                      onClick={() => setFilter("pending")}
                    >
                      Pending
                    </Button>
                  </div>
                </div>

                {filteredBookings.length === 0 ? (
                  <Card>
                    <CardContent className="flex flex-col items-center justify-center py-16">
                      <Hotel className="h-16 w-16 text-muted-foreground/50" />
                      <h3 className="mt-4 text-lg font-semibold">No bookings found</h3>
                      <p className="mt-2 text-center text-sm text-muted-foreground">
                        {filter === "all"
                          ? "You haven't made any bookings yet. Start exploring amazing hotels!"
                          : `No ${filter} bookings found. Try a different filter.`}
                      </p>
                      <Button className="mt-6">Browse Hotels</Button>
                    </CardContent>
                  </Card>
                ) : (
                  <div className="space-y-4">
                    {filteredBookings.map((booking) => (
                      <Card key={booking.id} className="overflow-hidden transition-shadow hover:shadow-md">
                        <div className="grid gap-4 md:grid-cols-[200px_1fr]">
                          <div className="relative h-48 md:h-auto">
                            <img
                              src={booking.image || "/placeholder.svg"}
                              alt={booking.hotelName}
                              className="h-full w-full object-cover"
                            />
                          </div>

                          <CardContent className="p-6">
                            <div className="flex flex-col gap-4">
                              <div className="flex items-start justify-between gap-4">
                                <div className="flex-1">
                                  <h3 className="text-xl font-semibold text-balance">{booking.hotelName}</h3>
                                  <div className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
                                    <MapPin className="h-4 w-4" />
                                    {booking.location}
                                  </div>
                                </div>

                                <Badge
                                  variant={booking.paymentStatus === "PAID" ? "default" : "secondary"}
                                  className={booking.paymentStatus === "PAID" ? "bg-success" : "bg-warning"}
                                >
                                  {booking.paymentStatus}
                                </Badge>
                              </div>

                              <Separator />

                              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                                <div className="flex items-center gap-2">
                                  <Calendar className="h-4 w-4 text-muted-foreground" />
                                  <div className="text-sm">
                                    <p className="font-medium">Check-in</p>
                                    <p className="text-muted-foreground">
                                      {new Date(booking.checkIn).toLocaleDateString("en-US", {
                                        month: "short",
                                        day: "numeric",
                                        year: "numeric",
                                      })}
                                    </p>
                                  </div>
                                </div>

                                <div className="flex items-center gap-2">
                                  <Calendar className="h-4 w-4 text-muted-foreground" />
                                  <div className="text-sm">
                                    <p className="font-medium">Check-out</p>
                                    <p className="text-muted-foreground">
                                      {new Date(booking.checkOut).toLocaleDateString("en-US", {
                                        month: "short",
                                        day: "numeric",
                                        year: "numeric",
                                      })}
                                    </p>
                                  </div>
                                </div>

                                <div className="flex items-center gap-2">
                                  <Hotel className="h-4 w-4 text-muted-foreground" />
                                  <div className="text-sm">
                                    <p className="font-medium">Room</p>
                                    <p className="text-muted-foreground">#{booking.roomNumber}</p>
                                  </div>
                                </div>

                                <div className="flex items-center gap-2">
                                  <Clock className="h-4 w-4 text-muted-foreground" />
                                  <div className="text-sm">
                                    <p className="font-medium">Duration</p>
                                    <p className="text-muted-foreground">{booking.nights} nights</p>
                                  </div>
                                </div>
                              </div>

                              <Separator />

                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                  <CreditCard className="h-4 w-4 text-muted-foreground" />
                                  <span className="text-sm text-muted-foreground">Total Amount:</span>
                                  <span className="text-lg font-semibold">${booking.totalAmount.toFixed(2)}</span>
                                </div>

                                <div className="flex gap-2">
                                  <Button variant="outline" size="sm">
                                    View Details
                                  </Button>
                                  {booking.paymentStatus === "PENDING" && <Button size="sm">Complete Payment</Button>}
                                </div>
                              </div>

                              <p className="text-xs text-muted-foreground">
                                Booked on{" "}
                                {new Date(booking.bookingDate).toLocaleDateString("en-US", {
                                  month: "long",
                                  day: "numeric",
                                  year: "numeric",
                                  hour: "2-digit",
                                  minute: "2-digit",
                                })}
                              </p>
                            </div>
                          </CardContent>
                        </div>
                      </Card>
                    ))}
                  </div>
                )}
              </TabsContent>

              {/* Settings Tab */}
              <TabsContent value="settings" className="mt-6 space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Account Settings</CardTitle>
                    <CardDescription>Manage your account preferences and personal information</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-4">
                      <div>
                        <h3 className="text-sm font-medium">Personal Information</h3>
                        <p className="text-sm text-muted-foreground">
                          Update your personal details and contact information
                        </p>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                          <label className="text-sm font-medium">First Name</label>
                          <p className="text-sm text-muted-foreground">{user.firstName || "Not set"}</p>
                        </div>

                        <div className="space-y-2">
                          <label className="text-sm font-medium">Last Name</label>
                          <p className="text-sm text-muted-foreground">{user.lastName || "Not set"}</p>
                        </div>

                        <div className="space-y-2 sm:col-span-2">
                          <label className="text-sm font-medium">Email Address</label>
                          <p className="text-sm text-muted-foreground">{user.primaryEmailAddress?.emailAddress}</p>
                        </div>
                      </div>

                      <Button variant="outline">
                        <User className="mr-2 h-4 w-4" />
                        Edit Information
                      </Button>
                    </div>

                    <Separator />

                    <div className="space-y-4">
                      <div>
                        <h3 className="text-sm font-medium">Preferences</h3>
                        <p className="text-sm text-muted-foreground">Customize your booking experience</p>
                      </div>

                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm font-medium">Email Notifications</p>
                            <p className="text-xs text-muted-foreground">Receive booking confirmations and updates</p>
                          </div>
                          <Button variant="outline" size="sm">
                            Configure
                          </Button>
                        </div>

                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm font-medium">Marketing Communications</p>
                            <p className="text-xs text-muted-foreground">Get special offers and promotions</p>
                          </div>
                          <Button variant="outline" size="sm">
                            Configure
                          </Button>
                        </div>
                      </div>
                    </div>

                    <Separator />

                    <div className="space-y-4">
                      <div>
                        <h3 className="text-sm font-medium text-destructive">Danger Zone</h3>
                        <p className="text-sm text-muted-foreground">Irreversible account actions</p>
                      </div>

                      <Button variant="destructive" size="sm">
                        Delete Account
                      </Button>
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

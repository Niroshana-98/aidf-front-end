import { User as UserIcon, Calendar, CreditCard, Hotel, Mail, Edit, ChevronRight, Bell, Shield } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"

export function ProfileSidebar({ user, stats }) {
  return (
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
              <UserIcon className="h-4 w-4" />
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
  )
}
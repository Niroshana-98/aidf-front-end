import { User as UserIcon, Mail, Phone, Calendar, MapPin, Edit } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export function ProfileInfoTab({ user }) {
  return (
    <div className="space-y-6">
      <Card className="shadow-lg border-0">
        <CardHeader>
          <CardTitle>Personal Information</CardTitle>
          <CardDescription>Your account details and contact information</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-medium flex items-center gap-2">
                <UserIcon className="h-4 w-4 text-muted-foreground" />
                First Name
              </label>
              <div className="rounded-lg border bg-muted/50 p-3">
                <p className="text-sm font-medium">{user.firstName || "Not set"}</p>
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium flex items-center gap-2">
                <UserIcon className="h-4 w-4 text-muted-foreground" />
                Last Name
              </label>
              <div className="rounded-lg border bg-muted/50 p-3">
                <p className="text-sm font-medium">{user.lastName || "Not set"}</p>
              </div>
            </div>
            <div className="space-y-2 sm:col-span-2">
              <label className="text-sm font-medium flex items-center gap-2">
                <Mail className="h-4 w-4 text-muted-foreground" />
                Email Address
              </label>
              <div className="rounded-lg border bg-muted/50 p-3">
                <p className="text-sm font-medium">{user.primaryEmailAddress?.emailAddress}</p>
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium flex items-center gap-2">
                <Phone className="h-4 w-4 text-muted-foreground" />
                Phone Number
              </label>
              <div className="rounded-lg border bg-muted/50 p-3">
                <p className="text-sm text-muted-foreground">Not provided</p>
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium flex items-center gap-2">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                Date of Birth
              </label>
              <div className="rounded-lg border bg-muted/50 p-3">
                <p className="text-sm text-muted-foreground">Not provided</p>
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            <Button className="bg-blue-600">
              <Edit className="mr-2 h-4 w-4" />
              Edit Profile
            </Button>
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
          <Button variant="outline" className="w-full">
            <MapPin className="mr-2 h-4 w-4" />
            Add Address
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
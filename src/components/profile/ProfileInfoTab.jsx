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
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
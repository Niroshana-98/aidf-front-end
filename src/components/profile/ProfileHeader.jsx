import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useNavigate } from "react-router-dom"

export function ProfileHeader() {
  const navigate = useNavigate()

  return (
    <div className="relative bg-gradient-to-r from-blue-600 to-purple-600 pb-32 pt-8">
      <div className="absolute inset-0 bg-black/10"></div>
      <div className="container relative mx-auto px-4">
        <div className="flex items-center justify-start gap-4">
          <Button
            variant="ghost"
            className="text-white hover:bg-white/20"
            onClick={() => navigate(-1)} // goes to previous page
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Go Back
          </Button>
          <h1 className="text-3xl font-bold text-white">My Profile</h1>
        </div>
      </div>
    </div>
  )
}

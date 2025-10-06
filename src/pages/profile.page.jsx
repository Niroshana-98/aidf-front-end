import { useUser } from "@clerk/clerk-react";
import { useEffect } from "react";
import { useNavigate } from "react-router";
import {
  User,
  Mail,
  Calendar,
  MapPin,
  Phone,
  Edit,
  Shield,
  CreditCard,
  Bell,
  Lock,
  Settings,
  BookOpen,
  Heart,
  Clock,
  Award,
  Briefcase,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

function ProfilePage() {
  const { user, isLoaded } = useUser();
  const navigate = useNavigate();

  // Check user role and redirect to appropriate dashboard
  useEffect(() => {
    if (isLoaded && user) {
      const userRole = user?.publicMetadata?.role;
      
      if (userRole === "admin") {
        navigate("/admin/profile");
      } else {
        navigate("/guest/profile");
      }
    }
  }, [isLoaded, user, navigate]);

  // Loading state
  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  return null;
}

export default ProfilePage;
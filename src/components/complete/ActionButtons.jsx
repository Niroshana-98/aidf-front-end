import { Button } from "@/components/ui/button";
import { Home } from "lucide-react";
import { useNavigate } from "react-router-dom";

export const ActionButtons = () => {
  const navigate = useNavigate();

  return (
    <div className="grid sm:grid-cols-2 gap-3">
      <Button 
        onClick={() => navigate("/profile")} 
        variant="outline"
        size="lg"
        className="w-full"
      >
        Back to Profile
      </Button>
      <Button 
        onClick={() => navigate("/")} 
        size="lg"
        className="w-full"
      >
        <Home className="w-4 h-4 mr-2" />
        Back to Home
      </Button>
    </div>
  );
};
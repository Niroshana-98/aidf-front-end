import { Mail } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export const EmailConfirmationBanner = ({ email }) => {
  if (!email) return null;

  return (
    <Card className="mb-6 border-green-200 bg-gradient-to-r from-green-50 to-emerald-50">
      <CardContent className="p-4">
        <div className="flex items-center justify-center text-sm md:text-base">
          <Mail className="w-5 h-5 text-green-600 mr-2 flex-shrink-0" />
          <p className="text-gray-700">
            Confirmation email sent to{" "}
            <span className="font-semibold text-green-700">{email}</span>
          </p>
        </div>
      </CardContent>
    </Card>
  );
};
import { Clock, Shield } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export const AdditionalInfoCards = () => (
  <div className="grid md:grid-cols-2 gap-4 mt-6">
    <Card className="border-blue-200 bg-blue-50">
      <CardContent className="p-4">
        <div className="flex items-start">
          <Clock className="w-5 h-5 text-blue-600 mr-3 mt-0.5 flex-shrink-0" />
          <div>
            <p className="font-semibold text-gray-900 mb-1">What's Next?</p>
            <p className="text-sm text-gray-600">
              Check your email for detailed instructions and directions to the hotel.
            </p>
          </div>
        </div>
      </CardContent>
    </Card>

    <Card className="border-purple-200 bg-purple-50">
      <CardContent className="p-4">
        <div className="flex items-start">
          <Shield className="w-5 h-5 text-purple-600 mr-3 mt-0.5 flex-shrink-0" />
          <div>
            <p className="font-semibold text-gray-900 mb-1">Need Help?</p>
            <p className="text-sm text-gray-600">
              Contact our 24/7 support team if you have any questions about your booking.
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  </div>
);
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { AlertCircle, ChevronLeft } from "lucide-react";

const ErrorDisplay = ({ error, onBack }) => (
  <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4">
    <Alert className="max-w-md border-red-200 bg-red-50 shadow-lg">
      <AlertCircle className="h-5 w-5 text-red-600" />
      <AlertDescription className="text-red-800 ml-2">
        <h2 className="text-lg font-semibold mb-2">Error Loading Hotel</h2>
        <p>{error?.data?.message || "Something went wrong. Please try again later."}</p>
      </AlertDescription>
    </Alert>
    <Button onClick={onBack} className="mt-6 bg-black hover:bg-gray-800">
      <ChevronLeft className="h-4 w-4 mr-2" />
      Go Back
    </Button>
  </div>
);

export default ErrorDisplay;
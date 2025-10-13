import { Button } from "@/components/ui/button";

export const BookingReference = ({ bookingId }) => (
  <div className="bg-gray-50 rounded-xl p-4 mb-6 border border-gray-200">
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
      <div>
        <p className="text-sm text-gray-600 mb-1">Booking Reference</p>
        <p className="font-mono text-sm font-semibold text-gray-900">{bookingId}</p>
      </div>
      <Button 
        variant="outline" 
        size="sm"
        onClick={() => navigator.clipboard.writeText(bookingId)}
      >
        Copy ID
      </Button>
    </div>
  </div>
);
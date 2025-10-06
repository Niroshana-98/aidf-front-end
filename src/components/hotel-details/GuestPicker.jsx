import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";

const GuestPicker = ({
  guests,
  maxGuests,
  showGuestPicker,
  onShowGuestPickerChange,
  onGuestsChange,
}) => {
  return (
    <Popover open={showGuestPicker} onOpenChange={onShowGuestPickerChange}>
      <PopoverTrigger asChild>
        <div className="p-3 border-t border-gray-400 cursor-pointer hover:bg-gray-50">
          <p className="text-xs font-semibold mb-1">GUESTS</p>
          <p className="text-sm text-gray-600">
            {guests} {guests === 1 ? "guest" : "guests"} (max {maxGuests})
          </p>
        </div>
      </PopoverTrigger>
      <PopoverContent className="w-80" align="start">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-semibold">Guests</p>
              <p className="text-sm text-gray-600">Maximum {maxGuests} guests</p>
            </div>
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="icon"
                className="h-8 w-8 rounded-full"
                onClick={() => onGuestsChange(Math.max(1, guests - 1))}
                disabled={guests <= 1}
              >
                -
              </Button>
              <span className="w-8 text-center font-semibold">{guests}</span>
              <Button
                variant="outline"
                size="icon"
                className="h-8 w-8 rounded-full"
                onClick={() => onGuestsChange(Math.min(maxGuests, guests + 1))}
                disabled={guests >= maxGuests}
              >
                +
              </Button>
            </div>
          </div>
          <Button
            onClick={() => onShowGuestPickerChange(false)}
            className="w-full bg-black hover:bg-gray-800"
          >
            Done
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
};

export default GuestPicker;
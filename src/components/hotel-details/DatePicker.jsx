import { useState } from "react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { format, addMonths } from "date-fns";
import { ChevronLeft, ChevronRight } from "lucide-react";

const DatePicker = ({
  checkInDate,
  checkOutDate,
  nights,
  price,
  showDatePicker,
  onShowDatePickerChange,
  onCheckInChange,
  onCheckOutChange,
}) => {
  const [selectingCheckIn, setSelectingCheckIn] = useState(true);
  const [hoveredDate, setHoveredDate] = useState(null);
  const [currentMonthOffset, setCurrentMonthOffset] = useState(0); 

  const handleDateSelect = (date) => {
    if (selectingCheckIn) {
      onCheckInChange(date);
      onCheckOutChange(null);
      setSelectingCheckIn(false);
    } else {
      if (date > checkInDate) {
        onCheckOutChange(date);
        setSelectingCheckIn(true);
        onShowDatePickerChange(false);
      }
    }
  };

  const clearDates = () => {
    onCheckInChange(null);
    onCheckOutChange(null);
    setSelectingCheckIn(true);
  };

  const isDateInRange = (date) => {
    if (!checkInDate || !hoveredDate) return false;
    return date > checkInDate && date <= hoveredDate;
  };

  const isDateDisabled = (date) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (date < today) return true;
    if (selectingCheckIn) return false;
    return checkInDate && date <= checkInDate;
  };

  const generateCalendar = () => {
    const today = new Date();
    const firstMonth = addMonths(new Date(today.getFullYear(), today.getMonth(), 1), currentMonthOffset);
    const secondMonth = addMonths(firstMonth, 1);
    return [firstMonth, secondMonth];
  };

  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();
    
    return { daysInMonth, startingDayOfWeek, year, month };
  };

  const handlePreviousMonth = () => {
    // Prevent going to past months (can't go below current month)
    if (currentMonthOffset > 0) {
      setCurrentMonthOffset(currentMonthOffset - 1);
    }
  };

  const handleNextMonth = () => {
    setCurrentMonthOffset(currentMonthOffset + 1);
  };

  const isPreviousDisabled = currentMonthOffset === 0;

  return (
    <Popover open={showDatePicker} onOpenChange={onShowDatePickerChange}>
      <PopoverTrigger asChild>
        <div className="grid grid-cols-2 divide-x divide-gray-400 cursor-pointer">
          <div className="p-3 hover:bg-gray-50">
            <p className="text-xs font-semibold mb-1">CHECK-IN</p>
            <p className="text-sm text-gray-600">
              {checkInDate ? format(checkInDate, "MM/dd/yyyy") : "Add date"}
            </p>
          </div>
          <div className="p-3 hover:bg-gray-50">
            <p className="text-xs font-semibold mb-1">CHECKOUT</p>
            <p className="text-sm text-gray-600">
              {checkOutDate ? format(checkOutDate, "MM/dd/yyyy") : "Add date"}
            </p>
          </div>
        </div>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start">
        <div className="p-6">
          {/* Header with navigation */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex-1">
              <p className="text-sm font-semibold text-gray-900">
                {selectingCheckIn ? "Select check-in date" : "Select check-out date"}
              </p>
              <p className="text-xs text-gray-500 mt-1">
                {checkInDate && !checkOutDate && "Minimum stay: 1 night"}
              </p>
            </div>
            
            {/* Navigation buttons */}
            <div className="flex items-center gap-2 ml-4">
              <Button
                variant="ghost"
                size="icon"
                onClick={handlePreviousMonth}
                disabled={isPreviousDisabled}
                className="h-8 w-8 rounded-full disabled:opacity-30"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={handleNextMonth}
                className="h-8 w-8 rounded-full"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>

            {(checkInDate || checkOutDate) && (
              <Button
                variant="ghost"
                size="sm"
                onClick={clearDates}
                className="text-xs underline ml-2"
              >
                Clear dates
              </Button>
            )}
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-2 gap-8">
            {generateCalendar().map((monthDate, monthIdx) => {
              const { daysInMonth, startingDayOfWeek, year, month } = getDaysInMonth(monthDate);
              const monthName = format(monthDate, "MMMM yyyy");

              return (
                <div key={monthIdx} className="min-w-[280px]">
                  <h3 className="text-center font-semibold mb-4">{monthName}</h3>
                  
                  {/* Day headers */}
                  <div className="grid grid-cols-7 gap-1 mb-2">
                    {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((day) => (
                      <div key={day} className="text-center text-xs font-medium text-gray-500 py-2">
                        {day}
                      </div>
                    ))}
                  </div>

                  {/* Days grid */}
                  <div className="grid grid-cols-7 gap-1">
                    {/* Empty cells for days before month starts */}
                    {Array.from({ length: startingDayOfWeek }).map((_, idx) => (
                      <div key={`empty-${idx}`} className="aspect-square" />
                    ))}

                    {/* Actual days */}
                    {Array.from({ length: daysInMonth }).map((_, dayIdx) => {
                      const day = dayIdx + 1;
                      const currentDate = new Date(year, month, day);
                      const isDisabled = isDateDisabled(currentDate);
                      const isCheckIn = checkInDate && format(currentDate, "yyyy-MM-dd") === format(checkInDate, "yyyy-MM-dd");
                      const isCheckOut = checkOutDate && format(currentDate, "yyyy-MM-dd") === format(checkOutDate, "yyyy-MM-dd");
                      const isInRange = checkInDate && checkOutDate && currentDate > checkInDate && currentDate < checkOutDate;
                      const isInHoverRange = !selectingCheckIn && isDateInRange(currentDate);

                      return (
                        <button
                          key={day}
                          onClick={() => !isDisabled && handleDateSelect(currentDate)}
                          onMouseEnter={() => !selectingCheckIn && setHoveredDate(currentDate)}
                          onMouseLeave={() => setHoveredDate(null)}
                          disabled={isDisabled}
                          className={`
                            aspect-square p-2 text-sm rounded-full
                            transition-colors duration-150
                            ${isDisabled ? "text-gray-300 cursor-not-allowed" : "hover:border-black cursor-pointer"}
                            ${isCheckIn || isCheckOut ? "bg-black text-white font-semibold" : ""}
                            ${isInRange || isInHoverRange ? "bg-gray-100" : ""}
                            ${!isDisabled && !isCheckIn && !isCheckOut ? "hover:bg-gray-50" : ""}
                          `}
                        >
                          {day}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Footer with nights display */}
          {checkInDate && checkOutDate && (
            <div className="mt-6 pt-6 border-t text-center">
              <p className="text-sm font-semibold">
                {nights} {nights === 1 ? "night" : "nights"} • ${price * nights}
              </p>
            </div>
          )}
        </div>
      </PopoverContent>
    </Popover>
  );
};

export default DatePicker;
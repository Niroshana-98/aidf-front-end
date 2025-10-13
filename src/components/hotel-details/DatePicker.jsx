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
    if (currentMonthOffset > 0) setCurrentMonthOffset(currentMonthOffset - 1);
  };

  const handleNextMonth = () => {
    setCurrentMonthOffset(currentMonthOffset + 1);
  };

  const isPreviousDisabled = currentMonthOffset === 0;

  return (
    <Popover open={showDatePicker} onOpenChange={onShowDatePickerChange}>
      <PopoverTrigger asChild>
        <div className="grid grid-cols-2 divide-x divide-gray-300 cursor-pointer rounded-lg border border-gray-200">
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

      {/* Popover content wrapper */}
      <PopoverContent
        className="w-[90vw] sm:w-auto max-w-[420px] sm:max-w-none p-0 rounded-xl shadow-xl overflow-hidden"
        align="start"
        sideOffset={10}
      >
        <div className="p-4 sm:p-6">
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <div className="flex-1 min-w-[160px]">
              <p className="text-sm font-semibold text-gray-900">
                {selectingCheckIn ? "Select check-in date" : "Select check-out date"}
              </p>
              <p className="text-xs text-gray-500 mt-1">
                {checkInDate && !checkOutDate && "Minimum stay: 1 night"}
              </p>
            </div>

            <div className="flex items-center gap-2">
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

              {(checkInDate || checkOutDate) && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clearDates}
                  className="text-xs underline ml-2"
                >
                  Clear
                </Button>
              )}
            </div>
          </div>

          {/* Calendar Section */}
          <div
            className="
              grid gap-8 
              grid-cols-1 sm:grid-cols-2 
              max-h-[65vh] overflow-y-auto sm:overflow-visible
            "
          >
            {generateCalendar().map((monthDate, monthIdx) => {
              const { daysInMonth, startingDayOfWeek, year, month } = getDaysInMonth(monthDate);
              const monthName = format(monthDate, "MMMM yyyy");

              return (
                <div key={monthIdx} className="min-w-[260px]">
                  <h3 className="text-center font-semibold mb-3 text-sm sm:text-base">
                    {monthName}
                  </h3>

                  {/* Days header */}
                  <div className="grid grid-cols-7 gap-1 mb-1">
                    {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((day) => (
                      <div
                        key={day}
                        className="text-center text-[11px] sm:text-xs font-medium text-gray-500 py-1"
                      >
                        {day}
                      </div>
                    ))}
                  </div>

                  {/* Days */}
                  <div className="grid grid-cols-7 gap-1 text-[11px] sm:text-sm">
                    {Array.from({ length: startingDayOfWeek }).map((_, idx) => (
                      <div key={`empty-${idx}`} className="aspect-square" />
                    ))}

                    {Array.from({ length: daysInMonth }).map((_, dayIdx) => {
                      const day = dayIdx + 1;
                      const currentDate = new Date(year, month, day);
                      const isDisabled = isDateDisabled(currentDate);
                      const isCheckIn =
                        checkInDate &&
                        format(currentDate, "yyyy-MM-dd") === format(checkInDate, "yyyy-MM-dd");
                      const isCheckOut =
                        checkOutDate &&
                        format(currentDate, "yyyy-MM-dd") === format(checkOutDate, "yyyy-MM-dd");
                      const isInRange =
                        checkInDate && checkOutDate && currentDate > checkInDate && currentDate < checkOutDate;
                      const isInHoverRange = !selectingCheckIn && isDateInRange(currentDate);

                      return (
                        <button
                          key={day}
                          onClick={() => !isDisabled && handleDateSelect(currentDate)}
                          onMouseEnter={() => !selectingCheckIn && setHoveredDate(currentDate)}
                          onMouseLeave={() => setHoveredDate(null)}
                          disabled={isDisabled}
                          className={`
                            aspect-square rounded-full flex items-center justify-center
                            transition-all duration-150
                            ${
                              isDisabled
                                ? "text-gray-300 cursor-not-allowed"
                                : "hover:bg-gray-100 cursor-pointer"
                            }
                            ${isCheckIn || isCheckOut ? "bg-black text-white font-semibold" : ""}
                            ${isInRange || isInHoverRange ? "bg-gray-100" : ""}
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

          {/* Footer */}
          {checkInDate && checkOutDate && (
            <div className="mt-6 pt-4 border-t text-center text-sm sm:text-base">
              <p className="font-semibold">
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

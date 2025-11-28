import { useState } from "react";
import { format, isSameMonth, isSameDay, isToday, addMonths, subMonths } from "date-fns";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ChevronLeft, ChevronRight, Video, MapPin, Users } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

const months = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

const morningSlots = ["09:00 AM", "10:00 AM", "11:00 AM"];
const afternoonSlots = ["02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM"];

const meetingTypes = [
  {
    id: "online",
    label: "Online Call",
    description: "Video conference via Zoom or Teams",
    icon: Video,
  },
  {
    id: "offline",
    label: "Offline Meeting",
    description: "Schedule for later without immediate booking",
    icon: Users,
  },
  {
    id: "in-person",
    label: "In-Person Session",
    description: "Meet at office location",
    icon: MapPin,
  },
];

export default function Scheduling() {
  const { toast } = useToast();
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [calendarMonth, setCalendarMonth] = useState<Date>(new Date());
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [selectedMeetingType, setSelectedMeetingType] = useState<string | null>(null);
  const [branchId, setBranchId] = useState("");

  const currentDate = new Date();
  const isCurrentMonth = isSameMonth(calendarMonth, currentDate);

  const handleMonthChange = (monthIndex: number) => {
    const newDate = new Date(calendarMonth.getFullYear(), monthIndex, 1);
    setCalendarMonth(newDate);
  };

  const handleSchedule = () => {
    if (!selectedDate || !selectedTime || !selectedMeetingType || !branchId) {
      toast({
        title: "Missing Information",
        description: "Please complete all fields to schedule your meeting.",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "✅ Meeting Scheduled",
      description: `${meetingTypes.find(t => t.id === selectedMeetingType)?.label} on ${format(selectedDate, "MMMM d, yyyy")} at ${selectedTime}`,
    });

    // Reset form
    setSelectedTime(null);
    setSelectedMeetingType(null);
    setBranchId("");
  };

  const isFormValid = selectedDate && selectedTime && selectedMeetingType && branchId;

  const weekday = format(selectedDate, "EEEE");
  const monthDay = format(selectedDate, "MMMM d");
  const year = format(selectedDate, "yyyy");

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Sticky Header */}
      <div className="sticky top-0 z-10 bg-[#5C8C24] rounded-b-3xl shadow-lg">
        <div className="container max-w-6xl mx-auto px-6 py-6 space-y-4">
          {/* Date Display */}
          <div className="flex flex-col gap-1 text-white">
            <p className="text-xl font-light">{weekday}</p>
            <p className="text-4xl font-black">{monthDay}</p>
          </div>

          {/* Month/Year Label */}
          <div className="flex flex-row gap-2 items-center">
            <p className="text-white font-black text-lg">Months</p>
            <p className="text-white/80 font-black text-lg">{year}</p>
          </div>

          {/* Month Pills - Scrollable */}
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setCalendarMonth(subMonths(calendarMonth, 1))}
              className="shrink-0 text-white hover:bg-white/20"
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>
            
            <div className="flex-1 overflow-x-auto scrollbar-hide">
              <div className="flex gap-2">
                {months.map((month, index) => {
                  const isSelected = calendarMonth.getMonth() === index;
                  return (
                    <button
                      key={month}
                      onClick={() => handleMonthChange(index)}
                      className={cn(
                        "shrink-0 px-5 py-3 rounded-sm text-white font-normal text-base cursor-pointer select-none transition-all",
                        isSelected ? "bg-[#758962]" : "bg-[#5C8C24] hover:bg-[#4a7020]"
                      )}
                    >
                      {month}
                    </button>
                  );
                })}
              </div>
            </div>

            <Button
              variant="ghost"
              size="icon"
              onClick={() => setCalendarMonth(addMonths(calendarMonth, 1))}
              className="shrink-0 text-white hover:bg-white/20"
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>

      <div className="container max-w-6xl mx-auto px-6 py-8">
        {/* Main Content Card */}
        <div className="bg-card rounded-3xl shadow-xl px-8 py-10 space-y-10">
          {/* Calendar Section */}
          <div>
            <div className="mb-6">
              <p className="text-foreground font-black text-3xl">Select Date</p>
              <p className="text-[#5C8C24] text-sm font-light">Pick your preferred date</p>
              <div className="w-full h-[2px] rounded-full bg-[#5C8C24] mt-3"></div>
            </div>
            
            <Calendar
              mode="single"
              selected={selectedDate}
              onSelect={(date) => {
                if (date) {
                  setSelectedDate(date);
                  setSelectedTime(null);
                }
              }}
              showOutsideDays={true}
              month={calendarMonth}
              onMonthChange={setCalendarMonth}
              className="w-full"
              classNames={{
                months: "flex w-full justify-center",
                month: "w-full max-w-2xl",
                caption: cn(
                  "flex justify-center pt-4 relative items-center mb-8",
                  isCurrentMonth ? "hidden" : ""
                ),
                caption_label: "text-2xl font-bold tracking-wide",
                nav: "space-x-3 flex items-center",
                nav_button: cn(
                  "h-14 w-14 bg-card border border-border p-0 opacity-80 hover:opacity-100 hover:bg-muted rounded-xl transition-all duration-200 shadow-sm hover:shadow-md"
                ),
                nav_button_previous: "absolute left-4",
                nav_button_next: "absolute right-4",
                table: "w-full border-collapse",
                head_row: "flex w-full mb-4",
                head_cell: "text-muted-foreground rounded-xl w-full font-semibold text-base py-4",
                row: "flex w-full mb-2",
                cell: cn(
                  "relative p-1 text-center text-base focus-within:relative focus-within:z-20 w-full h-16",
                  "[&:has([aria-selected])]:bg-accent/20 rounded-xl"
                ),
                day: cn(
                  "h-14 w-14 mx-auto p-0 font-medium rounded-xl transition-all duration-200 hover:bg-muted hover:scale-105 active:scale-95 border-2 border-transparent"
                ),
                day_selected: "bg-gradient-to-br from-[#5C8C24] to-[#4a7020] text-white hover:from-[#4a7020] hover:to-[#3d5c1a] font-bold shadow-lg scale-105 border-2 border-card",
                day_today: cn(
                  "bg-card text-foreground font-semibold border-2 border-border shadow-sm",
                  "hover:border-[#5C8C24]"
                ),
                day_outside: "text-muted-foreground opacity-60",
                day_disabled: "text-muted-foreground opacity-40",
                day_range_middle: "bg-muted text-foreground",
                day_range_start: "rounded-l-xl",
                day_range_end: "rounded-r-xl",
              }}
            />
          </div>

          {/* Time Slots Section */}
          <div>
            <div className="mb-6">
              <p className="text-foreground font-black text-3xl">Time of the day</p>
              <p className="text-[#5C8C24] text-sm font-light">Book your preferred time</p>
              <div className="w-full h-[2px] rounded-full bg-[#5C8C24] mt-3"></div>
            </div>

            <div className="max-w-2xl mx-auto grid md:grid-cols-2 gap-6">
              {/* Morning Slots */}
              <div className="flex flex-col">
                <div className="flex gap-1 font-bold text-lg mb-3">
                  <p className="text-foreground">Morning</p>
                  <p className="text-muted-foreground">Session</p>
                </div>
                <div className="space-y-3">
                  {morningSlots.map((time) => (
                    <div
                      key={time}
                      role="button"
                      onClick={() => setSelectedTime(time)}
                      className={cn(
                        "flex justify-center items-center rounded-md cursor-pointer transition-all",
                        selectedTime === time ? "bg-[#5C8C24] text-white" : "bg-[#F5FAEB] hover:bg-[#e8f4d8]"
                      )}
                    >
                      <div className="py-4 px-6 font-semibold text-sm">{time}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Afternoon Slots */}
              <div className="flex flex-col">
                <div className="flex gap-1 font-bold text-lg mb-3">
                  <p className="text-foreground">Afternoon</p>
                  <p className="text-muted-foreground">Session</p>
                </div>
                <div className="space-y-3">
                  {afternoonSlots.map((time) => (
                    <div
                      key={time}
                      role="button"
                      onClick={() => setSelectedTime(time)}
                      className={cn(
                        "flex justify-center items-center rounded-md cursor-pointer transition-all",
                        selectedTime === time ? "bg-[#5C8C24] text-white" : "bg-[#F5FAEB] hover:bg-[#e8f4d8]"
                      )}
                    >
                      <div className="py-4 px-6 font-semibold text-sm">{time}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Meeting Type Section */}
          <div>
            <div className="mb-6">
              <p className="text-foreground font-black text-3xl">Meeting Type</p>
              <p className="text-[#5C8C24] text-sm font-light">Select your preferred meeting type</p>
              <div className="w-full h-[2px] rounded-full bg-[#5C8C24] mt-3"></div>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              {meetingTypes.map((type) => {
                const Icon = type.icon;
                const isSelected = selectedMeetingType === type.id;
                return (
                  <Card
                    key={type.id}
                    className={cn(
                      "cursor-pointer transition-all shadow-md hover:shadow-lg border-2",
                      isSelected ? "border-[#5C8C24] bg-[#F5FAEB]" : "border-border hover:border-[#5C8C24]/50"
                    )}
                    onClick={() => setSelectedMeetingType(type.id)}
                  >
                    <CardHeader>
                      <div className="flex items-center gap-3">
                        <div className={cn(
                          "p-2 rounded-lg",
                          isSelected ? "bg-[#5C8C24] text-white" : "bg-muted"
                        )}>
                          <Icon className="h-5 w-5" />
                        </div>
                        <CardTitle className="text-base">{type.label}</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <CardDescription>{type.description}</CardDescription>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Branch ID Section */}
          <div>
            <div className="mb-6">
              <p className="text-foreground font-black text-3xl">Branch Information</p>
              <p className="text-[#5C8C24] text-sm font-light">Enter your branch details</p>
              <div className="w-full h-[2px] rounded-full bg-[#5C8C24] mt-3"></div>
            </div>

            <div className="max-w-2xl mx-auto">
              <div className="space-y-2">
                <label htmlFor="branchId" className="text-sm font-medium text-foreground">
                  Branch ID
                </label>
                <input
                  id="branchId"
                  type="text"
                  value={branchId}
                  onChange={(e) => setBranchId(e.target.value)}
                  placeholder="Enter branch ID"
                  className="w-full px-4 py-3 rounded-lg border-2 border-input bg-background focus:outline-none focus:border-[#5C8C24] transition-colors"
                />
              </div>
            </div>
          </div>

          {/* Schedule Button */}
          <div className="flex justify-center pt-4">
            <Button
              size="lg"
              onClick={handleSchedule}
              disabled={!isFormValid}
              className={cn(
                "px-12 py-6 text-lg rounded-xl shadow-lg transition-all font-bold",
                isFormValid ? "bg-[#5C8C24] hover:bg-[#4a7020]" : ""
              )}
            >
              Schedule Meeting
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

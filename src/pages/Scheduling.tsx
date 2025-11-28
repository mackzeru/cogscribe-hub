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

  return (
    <div className="min-h-screen bg-background">
      {/* Sticky Header */}
      <div className="sticky top-0 z-10 bg-background/95 backdrop-blur-sm border-b">
        <div className="container max-w-6xl mx-auto px-4 py-6">
          <div className="flex items-baseline gap-3">
            <h1 className="text-4xl font-bold text-foreground">
              {format(selectedDate, "EEEE, MMMM d")}
            </h1>
            <span className="text-xl text-muted-foreground">
              {format(selectedDate, "yyyy")}
            </span>
          </div>
        </div>
      </div>

      <div className="container max-w-6xl mx-auto px-4 py-8 space-y-8">
        {/* Month Pills */}
        <div className="relative">
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setCalendarMonth(subMonths(calendarMonth, 1))}
              className="shrink-0"
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>
            
            <div className="flex-1 overflow-x-auto scrollbar-hide">
              <div className="flex gap-2 pb-2">
                {months.map((month, index) => {
                  const isSelected = calendarMonth.getMonth() === index;
                  return (
                    <Button
                      key={month}
                      variant={isSelected ? "default" : "outline"}
                      onClick={() => handleMonthChange(index)}
                      className={cn(
                        "shrink-0 rounded-full px-6",
                        isSelected && "shadow-lg"
                      )}
                    >
                      {month}
                    </Button>
                  );
                })}
              </div>
            </div>

            <Button
              variant="ghost"
              size="icon"
              onClick={() => setCalendarMonth(addMonths(calendarMonth, 1))}
              className="shrink-0"
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Calendar */}
        <Card className="shadow-lg">
          <CardContent className="p-8">
            <Calendar
              mode="single"
              selected={selectedDate}
              onSelect={(date) => {
                if (date) {
                  setSelectedDate(date);
                  setSelectedTime(null);
                }
              }}
              month={calendarMonth}
              onMonthChange={setCalendarMonth}
              className="w-full"
              classNames={{
                months: "flex w-full",
                month: "w-full",
                caption: isCurrentMonth ? "hidden" : "flex justify-center pt-1 relative items-center mb-4",
                caption_label: "text-lg font-semibold",
                nav: "space-x-1 flex items-center",
                nav_button: cn(
                  "h-10 w-10 bg-transparent p-0 opacity-50 hover:opacity-100"
                ),
                nav_button_previous: "absolute left-1",
                nav_button_next: "absolute right-1",
                table: "w-full border-collapse",
                head_row: "flex w-full",
                head_cell: "text-muted-foreground rounded-md w-full font-normal text-sm",
                row: "flex w-full mt-2",
                cell: cn(
                  "relative p-0 text-center text-sm focus-within:relative focus-within:z-20 w-full",
                  "[&:has([aria-selected])]:bg-accent rounded-lg"
                ),
                day: cn(
                  "h-12 w-full p-0 font-normal rounded-lg hover:bg-accent hover:text-accent-foreground transition-colors"
                ),
                day_selected: "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground font-bold",
                day_today: "bg-accent text-accent-foreground font-semibold",
                day_outside: "text-muted-foreground opacity-50",
                day_disabled: "text-muted-foreground opacity-50",
              }}
            />
          </CardContent>
        </Card>

        {/* Time Slots */}
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold">Select Time</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {/* Morning Slots */}
            <Card className="shadow-md">
              <CardHeader>
                <CardTitle className="text-lg">Morning</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {morningSlots.map((time) => (
                  <Button
                    key={time}
                    variant={selectedTime === time ? "default" : "outline"}
                    onClick={() => setSelectedTime(time)}
                    className={cn(
                      "w-full justify-start rounded-xl shadow-sm hover:shadow-md transition-all",
                      selectedTime === time && "shadow-lg font-bold"
                    )}
                  >
                    {time}
                  </Button>
                ))}
              </CardContent>
            </Card>

            {/* Afternoon Slots */}
            <Card className="shadow-md">
              <CardHeader>
                <CardTitle className="text-lg">Afternoon</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {afternoonSlots.map((time) => (
                  <Button
                    key={time}
                    variant={selectedTime === time ? "default" : "outline"}
                    onClick={() => setSelectedTime(time)}
                    className={cn(
                      "w-full justify-start rounded-xl shadow-sm hover:shadow-md transition-all",
                      selectedTime === time && "shadow-lg font-bold"
                    )}
                  >
                    {time}
                  </Button>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Meeting Type */}
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold">Meeting Type</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {meetingTypes.map((type) => {
              const Icon = type.icon;
              const isSelected = selectedMeetingType === type.id;
              return (
                <Card
                  key={type.id}
                  className={cn(
                    "cursor-pointer transition-all shadow-md hover:shadow-lg",
                    isSelected && "ring-2 ring-primary shadow-lg"
                  )}
                  onClick={() => setSelectedMeetingType(type.id)}
                >
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className={cn(
                        "p-2 rounded-lg",
                        isSelected ? "bg-primary text-primary-foreground" : "bg-muted"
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

        {/* Branch ID Input */}
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold">Branch Information</h2>
          <Card className="shadow-md">
            <CardContent className="pt-6">
              <div className="space-y-2">
                <label htmlFor="branchId" className="text-sm font-medium">
                  Branch ID
                </label>
                <input
                  id="branchId"
                  type="text"
                  value={branchId}
                  onChange={(e) => setBranchId(e.target.value)}
                  placeholder="Enter branch ID"
                  className="w-full px-4 py-2 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Schedule Button */}
        <div className="flex justify-center pb-8">
          <Button
            size="lg"
            onClick={handleSchedule}
            disabled={!isFormValid}
            className="px-12 py-6 text-lg rounded-xl shadow-lg hover:shadow-xl transition-all"
          >
            Schedule Meeting
          </Button>
        </div>
      </div>
    </div>
  );
}

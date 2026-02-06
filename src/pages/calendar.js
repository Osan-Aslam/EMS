import React, { useState } from "react";
import moment from "moment";
import { Calendar, momentLocalizer } from "react-big-calendar";
import "react-big-calendar/lib/css/react-big-calendar.css";

const localizer = momentLocalizer(moment);

export default function CalendarPage() {
  const [events] = useState([
    {
      id: 1,
      title: "🎂 John Doe Birthday",
      start: new Date(2024, 1, 15),
      end: new Date(2024, 1, 15),
      type: "birthday",
    },
    {
      id: 2,
      title: "🌴 Annual Leave - Sarah",
      start: new Date(2024, 1, 20),
      end: new Date(2024, 1, 25),
      type: "leave",
    },
  ]);

  const eventStyleGetter = (event) => {
    let bg = "#3b82f6"; // default

    if (event.type === "birthday") bg = "#f59e0b"; // amber
    if (event.type === "leave") bg = "#10b981"; // green

    return {
      style: {
        backgroundColor: bg,
        borderRadius: "6px",
        color: "white",
        border: "none",
        padding: "4px 6px",
        fontSize: "12px",
      },
    };
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-default">Calendar</h1>

        <div className="flex gap-3 text-sm">
          <span className="flex items-center gap-2">
            <span className="h-3 w-3 rounded bg-amber-500" />
            Birthday
          </span>
          <span className="flex items-center gap-2">
            <span className="h-3 w-3 rounded bg-emerald-500" />
            Leave
          </span>
        </div>
      </div>

      <div className="rounded-xl border border-default bg-surface p-4 shadow-soft">
        <div className="h-[75vh]">
          <Calendar
            localizer={localizer}
            events={events}
            startAccessor="start"
            endAccessor="end"
            views={["month", "week", "day"]}
            popup
            eventPropGetter={eventStyleGetter}
          />
        </div>
      </div>
    </div>
  );
}

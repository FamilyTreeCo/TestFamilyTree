import React, { useState } from "react";
import { Calendar, dateFnsLocalizer } from "react-big-calendar";
import { format, parse, startOfWeek, getDay } from "date-fns";
import enUS from "date-fns/locale/en-US";
import "react-big-calendar/lib/css/react-big-calendar.css";

const locales = { "en-US": enUS };
const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek: () => startOfWeek(new Date(), { weekStartsOn: 0 }),
  getDay,
  locales,
});

export default function BranchCalendar() {
  const [events, setEvents] = useState([]);

  const handleSelectSlot = ({ start, end }) => {
    const title = window.prompt("Event title:");
    if (title) {
      setEvents([...events, { start, end, title }]);
    }
  };

  return (
    <div>
      <h2 className="text-lg font-semibold text-pine dark:text-beige mb-4">
        Family Calendar
      </h2>
      <div className="h-[500px] rounded-2xl border border-fern dark:border-fern/40 bg-white dark:bg-gray-700 p-2">
        <Calendar
          localizer={localizer}
          events={events}
          startAccessor="start"
          endAccessor="end"
          selectable
          onSelectSlot={handleSelectSlot}
          style={{ height: "100%" }}
          views={["month"]}
        />
      </div>
    </div>
  );
}

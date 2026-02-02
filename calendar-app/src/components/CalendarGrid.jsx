import dayjs from "dayjs";
import EventItem from "./EventItem";
import { globalDays } from "../data/globalDays";

function CalendarGrid({ month, events, onDateClick }) {
  const start = month.startOf("month").startOf("week");
  const end = month.endOf("month").endOf("week");

  const days = [];
  let date = start;
  while (date.isBefore(end)) {
    days.push(date);
    date = date.add(1, "day");
  }

  const weekDays = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];

  return (
    <>
      <div className="weekdays">
        {weekDays.map(d => <div key={d}>{d}</div>)}
      </div>

      <div className="calendar-grid">
        {days.map((day, i) => {
          const isToday = dayjs().isSame(day, "day");
          const key = day.format("MM-DD");
          const festival = globalDays[key];

          const dayEvents = events.filter(e =>
            dayjs(e.date).isSame(day, "day")
          );

          return (
            <div
              key={i}
              className={`day-tile ${isToday ? "today" : ""} ${festival ? "festival" : ""}`}
              onClick={() => onDateClick(day)}
            >
              <div className={`date-badge ${festival ? "heart" : "circle"}`}>
                {day.date()}
              </div>

              {festival && (
                <div className="festival-label">{festival.title}</div>
              )}

              {dayEvents.map(ev => (
                <EventItem
                  key={ev.id}
                  event={ev}
                  conflict={dayEvents.length > 1}
                />
              ))}
            </div>
          );
        })}
      </div>
    </>
  );
}

export default CalendarGrid;

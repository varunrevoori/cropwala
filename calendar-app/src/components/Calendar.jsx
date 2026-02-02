import dayjs from "dayjs";
import { useState } from "react";
import CalendarHeader from "./CalendarHeader";
import CalendarGrid from "./CalendarGrid";
import events from "../data/events.json";

function Calendar() {
  const [currentMonth, setCurrentMonth] = useState(dayjs());
  const [dark, setDark] = useState(false);

  const changeMonth = (monthIndex) => {
    setCurrentMonth(currentMonth.month(monthIndex));
  };

  const changeYear = (year) => {
    setCurrentMonth(currentMonth.year(year));
  };

  const nextMonth = () => {
    setCurrentMonth(currentMonth.add(1, "month"));
  };

  const prevMonth = () => {
    setCurrentMonth(currentMonth.subtract(1, "month"));
  };

  return (
    <div className={`app ${dark ? "dark" : ""}`}>
      <div className="calendar-wrapper">
        <div className="calendar">
          <CalendarHeader
            month={currentMonth}
            nextMonth={nextMonth}
            prevMonth={prevMonth}
            changeMonth={changeMonth}
            changeYear={changeYear}
            dark={dark}
            setDark={setDark}
          />

          <CalendarGrid
            month={currentMonth}
            events={events}
            onDateClick={() => {}}
          />
        </div>
      </div>
    </div>
  );
}

export default Calendar;

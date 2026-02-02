import { useState } from "react";

const months = [
  "January","February","March","April","May","June",
  "July","August","September","October","November","December"
];

function CalendarHeader({
  month,
  nextMonth,
  prevMonth,
  changeMonth,
  changeYear,
  dark,
  setDark
}) {
  const [showMonths, setShowMonths] = useState(false);
  const [showYears, setShowYears] = useState(false);

  const years = [];
  for (let i = 2015; i <= 2035; i++) years.push(i);

  return (
    <div className="calendar-header">
      <button onClick={prevMonth}>◀</button>

      <div className="month-year">
        <span
          className="clickable"
          onClick={() => {
            setShowMonths(!showMonths);
            setShowYears(false);
          }}
        >
          {month.format("MMMM")}
        </span>

        <span
          className="clickable"
          onClick={() => {
            setShowYears(!showYears);
            setShowMonths(false);
          }}
        >
          {month.format("YYYY")}
        </span>

        {showMonths && (
          <div className="dropdown">
            {months.map((m, index) => (
              <div
                key={m}
                onClick={() => {
                  changeMonth(index);
                  setShowMonths(false);
                }}
              >
                {m}
              </div>
            ))}
          </div>
        )}

        {showYears && (
          <div className="dropdown">
            {years.map((y) => (
              <div
                key={y}
                onClick={() => {
                  changeYear(y);
                  setShowYears(false);
                }}
              >
                {y}
              </div>
            ))}
          </div>
        )}
      </div>

      <button onClick={nextMonth}>▶</button>

      {/* NIGHT MODE TOGGLE */}
      <button onClick={() => setDark(!dark)}>
        {dark ? "☀️" : "🌙"}
      </button>
    </div>
  );
}

export default CalendarHeader;

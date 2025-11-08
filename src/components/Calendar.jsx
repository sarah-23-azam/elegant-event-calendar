import React, { useState, useEffect } from "react";
import dayjs from "dayjs";
import eventsData from "../data/events.json";
import "../styles/Calendar.css";

const Calendar = () => {
  const [currentMonth, setCurrentMonth] = useState(dayjs());
  const [events, setEvents] = useState([]);

  useEffect(() => {
    setEvents(eventsData);
  }, []);

  const startOfMonth = currentMonth.startOf("month");
  const endOfMonth = currentMonth.endOf("month");
  const daysInMonth = [];

  for (let i = 0; i < endOfMonth.date(); i++) {
    daysInMonth.push(startOfMonth.add(i, "day"));
  }

  const prevMonth = () => setCurrentMonth(currentMonth.subtract(1, "month"));
  const nextMonth = () => setCurrentMonth(currentMonth.add(1, "month"));

  const today = dayjs();

  return (
    <div className="calendar-container">
      <div className="calendar-header">
        <button onClick={prevMonth}>&lt; Previous</button>
        <h2>{currentMonth.format("MMMM YYYY")}</h2>
        <button onClick={nextMonth}>Next &gt;</button>
      </div>

      <div className="calendar-grid">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
          <div key={day} className="calendar-day-name">
            {day}
          </div>
        ))}

        {daysInMonth.map((day) => {
          const dayEvents = events.filter(
            (e) => e.date === day.format("YYYY-MM-DD")
          );

          return (
            <div
              key={day.format("YYYY-MM-DD")}
              className={`calendar-day ${
                day.isSame(today, "day") ? "today" : ""
              }`}
            >
              <span className="date-number">{day.date()}</span>
              <div className="events-container">
                {dayEvents.map((event, idx) => (
                  <div
                    key={idx}
                    className={`calendar-event ${
                      dayEvents.length > 1 ? "conflict" : ""
                    }`}
                    title={`${event.title} (${event.time} | ${event.duration})`}
                  >
                    {event.title} ({event.time})
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Calendar;


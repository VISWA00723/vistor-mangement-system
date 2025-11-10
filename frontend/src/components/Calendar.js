import React, { useState } from 'react';
import './Calendar.css';

function Calendar({ visitors }) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [viewMode, setViewMode] = useState('month'); // 'month' or 'week'

  const getDaysInMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const getVisitorsForDate = (dayOfMonth) => {
    return visitors.filter(v => {
      const visitDate = new Date(v.date).toDateString();
      const checkDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), dayOfMonth).toDateString();
      return visitDate === checkDate;
    });
  };

  const getVisitorsForDateObj = (dateObj) => {
    return visitors.filter(v => {
      const visitDate = new Date(v.date).toDateString();
      const checkDate = dateObj.toDateString();
      return visitDate === checkDate;
    });
  };

  const previousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1));
  };

  const previousWeek = () => {
    const newDate = new Date(currentDate);
    newDate.setDate(newDate.getDate() - 7);
    setCurrentDate(newDate);
  };

  const nextWeek = () => {
    const newDate = new Date(currentDate);
    newDate.setDate(newDate.getDate() + 7);
    setCurrentDate(newDate);
  };

  const getWeekDays = () => {
    const curr = new Date(currentDate);
    const first = curr.getDate() - curr.getDay();
    const weekDays = [];
    for (let i = 0; i < 7; i++) {
      const date = new Date(curr.setDate(first + i));
      weekDays.push(new Date(date));
    }
    return weekDays;
  };

  const daysInMonth = getDaysInMonth(currentDate);
  const firstDay = getFirstDayOfMonth(currentDate);
  const days = [];

  for (let i = 0; i < firstDay; i++) {
    days.push(null);
  }

  for (let i = 1; i <= daysInMonth; i++) {
    days.push(i);
  }

  const monthName = currentDate.toLocaleString('default', { month: 'long', year: 'numeric' });
  const weekDays = getWeekDays();
  const weekStart = weekDays[0].toLocaleDateString('default', { month: 'short', day: 'numeric' });
  const weekEnd = weekDays[6].toLocaleDateString('default', { month: 'short', day: 'numeric' });

  return (
    <div className="timesheet-container">
      {/* View Mode Selector */}
      <div className="view-selector">
        <button
          className={`view-btn ${viewMode === 'month' ? 'active' : ''}`}
          onClick={() => setViewMode('month')}
        >
          📅 Month View
        </button>
        <button
          className={`view-btn ${viewMode === 'week' ? 'active' : ''}`}
          onClick={() => setViewMode('week')}
        >
          📊 Week View
        </button>
      </div>

      {/* Month View */}
      {viewMode === 'month' && (
        <div className="timesheet-grid">
          <div className="timesheet-header">
            <button onClick={previousMonth} className="nav-button">←</button>
            <h2>{monthName}</h2>
            <button onClick={nextMonth} className="nav-button">→</button>
          </div>

          <div className="weekdays-header">
            <div>Sun</div>
            <div>Mon</div>
            <div>Tue</div>
            <div>Wed</div>
            <div>Thu</div>
            <div>Fri</div>
            <div>Sat</div>
          </div>

          <div className="calendar-grid-days">
            {days.map((day, index) => {
              const dayVisitors = day ? getVisitorsForDate(day) : [];
              
              return (
                <div
                  key={index}
                  className={`timesheet-day ${day ? 'active' : 'empty'} ${dayVisitors.length > 0 ? 'has-visitors' : ''}`}
                >
                  {day && (
                    <>
                      <div className="day-header">
                        <span className="day-number">{day}</span>
                        {dayVisitors.length > 0 && (
                          <span className="visitor-badge">{dayVisitors.length}</span>
                        )}
                      </div>
                      <div className="day-visitors">
                        {dayVisitors.slice(0, 2).map((v, idx) => (
                          <div key={idx} className="visitor-preview">
                            <span className="visitor-initial">{v.name.charAt(0)}</span>
                            <span className="visitor-name-short">{v.name.split(' ')[0]}</span>
                          </div>
                        ))}
                        {dayVisitors.length > 2 && (
                          <div className="visitor-more">+{dayVisitors.length - 2} more</div>
                        )}
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Week View */}
      {viewMode === 'week' && (
        <div className="week-view">
          <div className="timesheet-header">
            <button onClick={previousWeek} className="nav-button">←</button>
            <h2>Week of {weekStart} - {weekEnd}</h2>
            <button onClick={nextWeek} className="nav-button">→</button>
          </div>

          <div className="week-grid">
            {weekDays.map((date, index) => {
              const dayVisitors = getVisitorsForDateObj(date);
              const dayName = date.toLocaleString('default', { weekday: 'short' });
              const dayNum = date.getDate();
              const isToday = date.toDateString() === new Date().toDateString();

              return (
                <div key={index} className={`week-day ${isToday ? 'today' : ''}`}>
                  <div className="week-day-header">
                    <div className="week-day-name">{dayName}</div>
                    <div className={`week-day-num ${isToday ? 'today-num' : ''}`}>{dayNum}</div>
                  </div>
                  <div className="week-day-content">
                    {dayVisitors.length > 0 ? (
                      <div className="week-visitors">
                        {dayVisitors.map((visitor, idx) => (
                          <div key={idx} className="week-visitor-item">
                            <div className="visitor-time-range">
                              {visitor.timeFrom && visitor.timeTo ? (
                                <span className="time-badge">{visitor.timeFrom} - {visitor.timeTo}</span>
                              ) : (
                                <span className="time-badge">All Day</span>
                              )}
                            </div>
                            <div className="visitor-details-compact">
                              <p className="visitor-name-compact">{visitor.name}</p>
                              <p className="visitor-company-compact">{visitor.company}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="no-visitors-day">No visits</div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export default Calendar;

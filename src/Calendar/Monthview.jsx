import React from 'react';
import CalendarCell from './CalendarCell';
import { getDaysInMonth, getMonthName, getDayName } from '../utils/date.utils';

const MonthView = ({
  currentDate,
  events,
  onCellClick,
  onEventClick,
}) => {
  const days = getDaysInMonth(currentDate);
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <div className="bg-white rounded-lg shadow-sm overflow-hidden">
  
      <div className="grid grid-cols-7 border-b border-gray-200">
        {dayNames.map((dayName) => (
          <div
            key={dayName}
            className="p-1 sm:p-2 md:p-3 text-center text-xs sm:text-sm font-semibold text-gray-700 bg-gray-50"
          >
            <span className="hidden sm:inline">{dayName}</span>
            <span className="sm:hidden">{dayName.charAt(0)}</span>
          </div>
        ))}
      </div>

      
      <div className="grid grid-cols-7">
        {days.map((date, index) => (
          <CalendarCell
            key={index}
            date={date}
            currentDate={currentDate}
            events={events}
            onClick={onCellClick}
            onEventClick={onEventClick}
          />
        ))}
      </div>
    </div>
  );
};

export default MonthView;


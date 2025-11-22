import React from 'react';
import { isToday, isCurrentMonth, formatDate } from '../utils/date.utils';
import { getEventsForDate } from '../utils/event.util';

const CalendarCell = ({
  date,
  currentDate,
  events = [],
  onClick,
  onEventClick,
  className = '',
}) => {
  if (!date) {
    return <div className="border border-gray-200 bg-gray-50 min-h-[60px] sm:min-h-[80px] md:min-h-[100px]" />;
  }

  const isTodayDate = isToday(date);
  const isCurrentMonthDate = isCurrentMonth(date, currentDate);
  const dayEvents = getEventsForDate(events, date);
  const dateKey = formatDate(date);

  const cellClasses = `
    border border-gray-200 p-1 sm:p-2 min-h-[60px] sm:min-h-[80px] md:min-h-[100px]
    ${isCurrentMonthDate ? 'bg-white' : 'bg-gray-50'}
    ${isTodayDate ? 'ring-1 sm:ring-2 ring-blue-500' : ''}
    hover:bg-gray-50 transition-colors cursor-pointer
    ${className}
  `;

  return (
    <div
      className={cellClasses}
      onClick={() => onClick && onClick(date)}
    >
      <div className="flex items-center justify-between mb-0.5 sm:mb-1">
        <span
          className={`
            text-xs sm:text-sm font-semibold
            ${isTodayDate ? 'bg-blue-600 text-white rounded-full w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 flex items-center justify-center text-xs sm:text-sm' : ''}
            ${!isCurrentMonthDate ? 'text-gray-400' : 'text-gray-900'}
          `}
        >
          {date.getDate()}
        </span>
      </div>
      
      <div className="space-y-0.5 sm:space-y-1">
        {dayEvents.slice(0, 3).map((event) => (
          <div
            key={event.id}
            onClick={(e) => {
              e.stopPropagation();
              onEventClick && onEventClick(event);
            }}
            className="text-[10px] sm:text-xs px-1 sm:px-2 py-0.5 sm:py-1 rounded truncate cursor-pointer hover:opacity-80 transition-opacity"
            style={{
              backgroundColor: event.color || '#3b82f6',
              color: 'white',
            }}
            title={event.title}
          >
            <span className="hidden sm:inline">{event.title}</span>
            <span className="sm:hidden">•</span>
          </div>
        ))}
        {dayEvents.length > 3 && (
          <div className="text-[10px] sm:text-xs text-gray-500 font-medium">
            +{dayEvents.length - 3} more
          </div>
        )}
      </div>
    </div>
  );
};

export default CalendarCell;


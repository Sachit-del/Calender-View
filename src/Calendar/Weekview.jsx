import React from 'react';
import { getDaysInWeek, isToday, formatDate } from '../utils/date.utils';
import { getEventsForDate, formatEventTime } from '../utils/event.util';

const WeekView = ({
  currentDate,
  events,
  onCellClick,
  onEventClick,
}) => {
  const days = getDaysInWeek(currentDate);
  const hours = Array.from({ length: 24 }, (_, i) => i);

  return (
    <div className="bg-white rounded-lg shadow-sm overflow-x-auto">
      <div className="min-w-[600px] sm:min-w-[800px]">

        <div className="grid grid-cols-8 border-b border-gray-200">
          <div className="p-2 sm:p-3 text-xs sm:text-sm font-semibold text-gray-700 bg-gray-50 border-r border-gray-200" />
          {days.map((day) => {
            const isTodayDate = isToday(day);
            return (
              <div
                key={formatDate(day)}
                className={`p-2 sm:p-3 text-center border-r border-gray-200 ${
                  isTodayDate
                    ? 'bg-blue-50 border-blue-200'
                    : 'bg-gray-50'
                }`}
              >
                <div className="text-[10px] sm:text-xs text-gray-500 uppercase">
                  <span className="hidden sm:inline">
                    {day.toLocaleDateString('en-US', { weekday: 'short' })}
                  </span>
                  <span className="sm:hidden">
                    {day.toLocaleDateString('en-US', { weekday: 'narrow' })}
                  </span>
                </div>
                <div
                  className={`text-sm sm:text-lg font-semibold ${
                    isTodayDate ? 'text-blue-600' : 'text-gray-900'
                  }`}
                >
                  {day.getDate()}
                </div>
              </div>
            );
          })}
        </div>

        
        <div className="grid grid-cols-8">
          
          <div className="border-r border-gray-200">
            {hours.map((hour) => (
              <div
                key={hour}
                className="h-12 sm:h-16 border-b border-gray-100 p-1 sm:p-2 text-[10px] sm:text-xs text-gray-500"
              >
                {hour === 0
                  ? '12A'
                  : hour < 12
                  ? `${hour}A`
                  : hour === 12
                  ? '12P'
                  : `${hour - 12}P`}
                <span className="hidden sm:inline">M</span>
              </div>
            ))}
          </div>

          
          {days.map((day) => {
            const dayEvents = getEventsForDate(events, day);
            return (
              <div
                key={formatDate(day)}
                className="border-r border-gray-200 relative"
              >
                {hours.map((hour) => (
                  <div
                    key={hour}
                    className="h-12 sm:h-16 border-b border-gray-100 hover:bg-gray-50 cursor-pointer transition-colors"
                    onClick={() => {
                      const date = new Date(day);
                      date.setHours(hour, 0, 0, 0);
                      onCellClick && onCellClick(date);
                    }}
                  />
                ))}
                
               
                {dayEvents.map((event) => {
                  const startDate = new Date(event.start);
                  const endDate = event.end ? new Date(event.end) : startDate;
                  const startHour = startDate.getHours() + startDate.getMinutes() / 60;
                  const endHour = endDate.getHours() + endDate.getMinutes() / 60;
                  const duration = endHour - startHour;
                  
                  return (
                    <div
                      key={event.id}
                      onClick={(e) => {
                        e.stopPropagation();
                        onEventClick && onEventClick(event);
                      }}
                      className="absolute left-0.5 sm:left-1 right-0.5 sm:right-1 rounded px-1 sm:px-2 py-0.5 sm:py-1 text-[10px] sm:text-xs text-white cursor-pointer hover:opacity-80 transition-opacity z-10"
                      style={{
                        top: `${(startHour / 24) * 100}%`,
                        height: `${(duration / 24) * 100}%`,
                        minHeight: '16px',
                        backgroundColor: event.color || '#3b82f6',
                      }}
                      title={`${event.title} - ${formatEventTime(event.start)}`}
                    >
                      <div className="font-semibold truncate hidden sm:block">{event.title}</div>
                      <div className="font-semibold truncate sm:hidden">{event.title.charAt(0)}</div>
                      <div className="text-[9px] sm:text-xs opacity-90 hidden sm:block">
                        {formatEventTime(event.start)}
                      </div>
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default WeekView;


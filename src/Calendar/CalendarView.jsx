import React from 'react';
import { useCalendar } from '../hooks/useCalendar';
import { useEventManager } from '../hooks/useEventManager';
import MonthView from './Monthview';
import WeekView from './Weekview';
import EventModal from './EventModal';
import Button from '../primitives/button';
import { getMonthName, formatDate } from '../utils/date.utils';
import { Link } from 'react-router-dom';
import { SlArrowLeft } from 'react-icons/sl';

const CalendarView = () => {
  const {
    currentDate,
    view,
    setView,
    goToToday,
    goToPreviousMonth,
    goToNextMonth,
    goToPreviousWeek,
    goToNextWeek,
    goToPreviousDay,
    goToNextDay,
  } = useCalendar();

  const {
    events,
    selectedEvent,
    isModalOpen,
    addEvent,
    updateEvent,
    deleteEvent,
    openModal,
    closeModal,
  } = useEventManager();

  const handleCellClick = (date) => {
    openModal(null, date);
  };

  const handleEventClick = (event) => {
    openModal(event);
  };

  const handleSaveEvent = (eventId, eventData) => {
    if (eventId) {
      updateEvent(eventId, eventData);
    } else {
      addEvent(eventData);
    }
  };

  const handleDeleteEvent = (eventId) => {
    deleteEvent(eventId);
  };

  const handlePrevious = () => {
    if (view === 'month') goToPreviousMonth();
    else if (view === 'week') goToPreviousWeek();
    else goToPreviousDay();
  };

  const handleNext = () => {
    if (view === 'month') goToNextMonth();
    else if (view === 'week') goToNextWeek();
    else goToNextDay();
  };

  const getViewTitle = () => {
    if (view === 'month') {
      return `${getMonthName(currentDate)} ${currentDate.getFullYear()}`;
    } else if (view === 'week') {
      const weekStart = new Date(currentDate);
      weekStart.setDate(currentDate.getDate() - currentDate.getDay());
      const weekEnd = new Date(weekStart);
      weekEnd.setDate(weekStart.getDate() + 6);
      return `${weekStart.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - ${weekEnd.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}`;
    } else {
      return currentDate.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      });
    }
  };

  return (
    
    <div className="p-2 sm:p-4 md:p-6 bg-gray-50 min-h-screen">
       <div><nav className=' navbar parentContainer'>
                <Link className='text-black hover' to= "/about" >About</Link>  
              </nav>
              </div>
      <div className="max-w-7xl mx-auto">
        
        <div className="bg-white rounded-lg shadow-sm p-3 sm:p-4 md:p-6 mb-4 sm:mb-6">
          <div className="flex flex-col gap-3 sm:gap-4">
        
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 truncate">
                {getViewTitle()}
              </h1>
              <div className="flex items-center gap-2 flex-wrap">
                <Button
                  onClick={handlePrevious}
                  variant="outline"
                  size="sm"
                  aria-label="Previous"
                  className="flex-shrink-0"
                >
                  <svg
                    className="w-4 h-4 sm:w-5 sm:h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 19l-7-7 7-7"
                    />
                  </svg>
                </Button>
                <Button
                  onClick={goToToday}
                  variant="outline"
                  size="sm"
                  className="flex-shrink-0"
                >
                  <span className="hidden sm:inline">Today</span>
                  <span className="sm:hidden">Now</span>
                </Button>
                <Button
                  onClick={handleNext}
                  variant="outline"
                  size="sm"
                  aria-label="Next"
                  className="flex-shrink-0"
                >
                  <svg
                    className="w-4 h-4 sm:w-5 sm:h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </Button>
              </div>
            </div>

           
            <div className="flex items-center gap-2 flex-wrap">
              <Button
                onClick={() => setView('month')}
                variant={view === 'month' ? 'primary' : 'outline'}
                size="sm"
                className="flex-1 sm:flex-initial"
              >
                Month
              </Button>
              <Button
                onClick={() => setView('week')}
                variant={view === 'week' ? 'primary' : 'outline'}
                size="sm"
                className="flex-1 sm:flex-initial"
              >
                Week
              </Button>
              <Button
                onClick={() => openModal()}
                variant="primary"
                size="sm"
                className="flex-1 sm:flex-initial sm:ml-4"
              >
                <svg
                  className="w-4 h-4 sm:w-5 sm:h-5 sm:mr-1 inline"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 4v16m8-8H4"
                  />
                </svg>
                <span className="hidden sm:inline">New Event</span>
                <span className="sm:hidden">New</span>
              </Button>
            </div>
          </div>
        </div>

        
        <div className="bg-white rounded-lg shadow-sm">
          {view === 'month' && (
            <MonthView
              currentDate={currentDate}
              events={events}
              onCellClick={handleCellClick}
              onEventClick={handleEventClick}
            />
          )}
          {view === 'week' && (
            <WeekView
              currentDate={currentDate}
              events={events}
              onCellClick={handleCellClick}
              onEventClick={handleEventClick}
            />
          )}
        </div>

       
        <EventModal
          isOpen={isModalOpen}
          onClose={closeModal}
          event={selectedEvent}
          onSave={handleSaveEvent}
          onDelete={handleDeleteEvent}
        />
      </div>
    </div>
  );
};

export default CalendarView;


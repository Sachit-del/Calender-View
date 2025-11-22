export const isEventOnDate = (event, date) => {
  if (!event || !date) return false;
  
  const eventStart = new Date(event.start);
  const eventEnd = event.end ? new Date(event.end) : eventStart;
  
  const checkDate = new Date(date);
  checkDate.setHours(0, 0, 0, 0);
  
  eventStart.setHours(0, 0, 0, 0);
  eventEnd.setHours(23, 59, 59, 999);
  
  return checkDate >= eventStart && checkDate <= eventEnd;
};

export const getEventsForDate = (events, date) => {
  if (!events || !date) return [];
  return events.filter(event => isEventOnDate(event, date));
};

export const getEventsForDateRange = (events, startDate, endDate) => {
  if (!events || !startDate || !endDate) return [];
  
  return events.filter(event => {
    const eventStart = new Date(event.start);
    const eventEnd = event.end ? new Date(event.end) : eventStart;
    
    return (
      (eventStart >= startDate && eventStart <= endDate) ||
      (eventEnd >= startDate && eventEnd <= endDate) ||
      (eventStart <= startDate && eventEnd >= endDate)
    );
  });
};

export const sortEventsByTime = (events) => {
  if (!events) return [];
  return [...events].sort((a, b) => {
    const timeA = new Date(a.start).getTime();
    const timeB = new Date(b.start).getTime();
    return timeA - timeB;
  });
};

export const formatEventTime = (date) => {
  if (!date) return '';
  const d = new Date(date);
  const hours = d.getHours();
  const minutes = d.getMinutes();
  const ampm = hours >= 12 ? 'PM' : 'AM';
  const displayHours = hours % 12 || 12;
  const displayMinutes = minutes < 10 ? `0${minutes}` : minutes;
  return `${displayHours}:${displayMinutes} ${ampm}`;
};

export const generateEventId = () => {
  return `event_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};


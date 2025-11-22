import { useState, useCallback } from 'react';
import { generateEventId } from '../utils/event.util';

export const useEventManager = (initialEvents = []) => {
  const [events, setEvents] = useState(initialEvents);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const addEvent = useCallback((eventData) => {
    const newEvent = {
      id: generateEventId(),
      title: eventData.title || 'Untitled Event',
      description: eventData.description || '',
      start: eventData.start,
      end: eventData.end || eventData.start,
      color: eventData.color || '#3b82f6',
      ...eventData,
    };
    
    setEvents(prev => [...prev, newEvent]);
    return newEvent;
  }, []);

  const updateEvent = useCallback((eventId, updates) => {
    setEvents(prev =>
      prev.map(event =>
        event.id === eventId ? { ...event, ...updates } : event
      )
    );
  }, []);

  const deleteEvent = useCallback((eventId) => {
    setEvents(prev => prev.filter(event => event.id !== eventId));
    setSelectedEvent(null);
  }, []);

  const openModal = useCallback((event = null, date = null) => {
    setSelectedEvent(event);
    setIsModalOpen(true);
    if (date && !event) {
      setSelectedEvent({ start: date, end: date });
    }
  }, []);

  const closeModal = useCallback(() => {
    setIsModalOpen(false);
    setSelectedEvent(null);
  }, []);

  return {
    events,
    selectedEvent,
    isModalOpen,
    addEvent,
    updateEvent,
    deleteEvent,
    openModal,
    closeModal,
    setEvents,
  };
};


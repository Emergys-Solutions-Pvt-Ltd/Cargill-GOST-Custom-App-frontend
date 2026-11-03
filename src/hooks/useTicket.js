import { useEffect, useState } from 'react';
import { apiClient } from '../services/network.service';

/** Loads one ticket of a module (Detail and History pages): { ticket, error }. */
export const useTicket = (moduleId, ticketId) => {
  const [state, setState] = useState({ ticket: null, error: '' });

  useEffect(() => {
    let alive = true;
    setState({ ticket: null, error: '' });
    apiClient
      .get(`/modules/${moduleId}/tickets/${encodeURIComponent(ticketId)}`)
      .then((response) => alive && setState({ ticket: response.data, error: '' }))
      .catch((err) => alive && setState({ ticket: null, error: err.response?.data?.message || 'Failed to load the ticket' }));
    return () => {
      alive = false;
    };
  }, [moduleId, ticketId]);

  return state;
};

import axios from 'axios';

const API_BASE_URL = 'http://127.0.0.1:8000';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Error handler
const handleError = (error) => {
  if (error.response) {
    throw {
      status: error.response.status,
      message: error.response.data?.detail || 'An error occurred',
      data: error.response.data,
    };
  }
  throw {
    status: 0,
    message: error.message || 'Network error',
  };
};

// Vehicle Entry
export const createEntry = async (data) => {
  try {
    const response = await apiClient.post('/entry', {
      plate: data.plate.toUpperCase(),
      customer_name: data.customer_name || '',
      phone: data.phone || '',
    });
    return response.data;
  } catch (error) {
    handleError(error);
  }
};

// Vehicle Exit
export const exitVehicle = async (ticketId) => {
  try {
    const response = await apiClient.post('/exit', {
      ticket_id: ticketId,
    });
    return response.data;
  } catch (error) {
    handleError(error);
  }
};

// Payment
export const makePayment = async (data) => {
  try {
    const response = await apiClient.post('/payment', {
      ticket_id: data.ticket_id,
      amount: data.amount,
      method: data.method,
    });
    return response.data;
  } catch (error) {
    handleError(error);
  }
};

// Dashboard Stats
export const getDashboard = async () => {
  try {
    const response = await apiClient.get('/dashboard');
    return response.data;
  } catch (error) {
    handleError(error);
  }
};

// Active Tickets
export const getTickets = async () => {
  try {
    const response = await apiClient.get('/tickets');
    return response.data;
  } catch (error) {
    handleError(error);
  }
};

// Vehicle History
export const getHistory = async (plate) => {
  try {
    const response = await apiClient.get(`/history/${plate}`);
    return response.data;
  } catch (error) {
    handleError(error);
  }
};

// Slots
export const getSlots = async () => {
  try {
    const response = await apiClient.get('/slots');
    return response.data;
  } catch (error) {
    handleError(error);
  }
};

export default apiClient;

import { message } from 'antd';

export const showSuccess = (content: string) => {
  message.success(content);
};

export const showError = (content: string) => {
  message.error(content);
};

export const showWarning = (content: string) => {
  message.warning(content);
};

export const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
  }).format(amount);
};

export const formatDate = (date: string | Date) => {
  return new Intl.DateTimeFormat('vi-VN').format(new Date(date));
};

export const validateEmail = (email: string) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

export const validatePhone = (phone: string) => {
  const regex = /^[\+]?[0-9]{10,15}$/;
  return regex.test(phone);
};

export const generateId = () => {
  return Math.random().toString(36).substr(2, 9);
};

export const getStatusColor = (status: string) => {
  const colors: Record<string, string> = {
    active: 'green',
    inactive: 'orange',
    terminated: 'red',
    pending: 'blue',
    approved: 'green',
    rejected: 'red',
    draft: 'orange',
    processed: 'blue',
    paid: 'green',
    open: 'green',
    closed: 'red',
    applied: 'blue',
    screening: 'orange',
    interview: 'purple',
    offer: 'cyan',
    hired: 'green',
  };
  return colors[status] || 'default';
};
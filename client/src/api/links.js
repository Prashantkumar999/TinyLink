import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export const createLink = async (url, code) => {
  const response = await axios.post(`${API_URL}/links`, { url, code });
  return response.data;
};

export const getAllLinks = async () => {
  const response = await axios.get(`${API_URL}/links`);
  return response.data;
};

export const getLinkByCode = async (code) => {
  const response = await axios.get(`${API_URL}/links/${code}`);
  return response.data;
};

export const deleteLink = async (code) => {
  const response = await axios.delete(`${API_URL}/links/${code}`);
  return response.data;
};


import { apiClient } from '../services/network.service.js';
import { ApiConfig } from './configAPI.js';

export const login = async () => {
  try {
    const response = await apiClient.get(ApiConfig.LOGIN);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getFRList = async body => {
  try {
    const response = await apiClient.post(ApiConfig.GET_FR, body);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Admin > Access Control users. Each returns the backend's { success, message, data } reply.

/** body: { search, page, pageSize, sortBy, sortOrder } → data: { users: [{ userGuid, roleCode, userName, email, phoneNo }], pagination } */
export const getUsers = async body => {
  try {
    const response = await apiClient.post(ApiConfig.GET_USERS, body);
    return response.data;
  } catch (error) {
    throw error;
  }
};

/** body: { roleCode, userName, email, phoneNo } */
export const addUser = async body => {
  try {
    const response = await apiClient.post(ApiConfig.ADD_USER, body);
    return response.data;
  } catch (error) {
    throw error;
  }
};

/** body: { userGuid, roleCode, userName, email, phoneNo } */
export const editUser = async body => {
  try {
    const response = await apiClient.post(ApiConfig.EDIT_USER, body);
    return response.data;
  } catch (error) {
    throw error;
  }
};

/** body: { userGuids: [...] } */
export const deleteUsers = async body => {
  try {
    const response = await apiClient.post(ApiConfig.DELETE_USERS, body);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getBillingDetails = async body => {
  try {
    const response = await apiClient.post(ApiConfig.GET_BILLING_DETAILS, body);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getBillingHistory = async body => {
  try {
    const response = await apiClient.post(ApiConfig.GET_BILLING_HISTORY, body);
    return response.data;
  } catch (error) {
    throw error;
  }
};

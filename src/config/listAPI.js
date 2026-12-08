import { apiClient } from '../services/network.service.js';
import {ApiConfig} from './configAPI.js';

export const login = async () => {
  try {
    const response = await apiClient.get(ApiConfig.LOGIN);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getFRList = async (body) => {
  try {
    const response = await apiClient.post(ApiConfig.GET_FR,body);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Admin > Access Control users. Each returns the backend's { success, message, data } reply.

/** body: { search, page, pageSize, sortBy, sortOrder } → data: { users: [{ userGuid, roleCode, userName, email, phoneNo }], pagination } */
export const getUsers = async (body) => {
  try {
    const response = await apiClient.post(ApiConfig.GET_USERS, body);
    return response.data;
  } catch (error) {
    throw error;
  }
};

/** body: { roleCode, userName, email, phoneNo } */
export const addUser = async (body) => {
  try {
    const response = await apiClient.post(ApiConfig.ADD_USER, body);
    return response.data;
  } catch (error) {
    throw error;
  }
};

/** body: { userGuid, roleCode, userName, email, phoneNo } */
export const editUser = async (body) => {
  try {
    const response = await apiClient.post(ApiConfig.EDIT_USER, body);
    return response.data;
  } catch (error) {
    throw error;
  }
};

/** body: { userGuids: [...] } */
export const deleteUsers = async (body) => {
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

// LSG ticket page. Each returns the backend's { success, message, data } reply.

/** body: { ticketId } → data: [{ lsgDetails, attachments: [{ s3RelativePath }] }] */
export const getLsgDetails = async body => {
  const response = await apiClient.post(ApiConfig.GET_LSG_DETAILS, body);
  return response.data;
};

/** body: { lsgId } → data: [{ historyId, action, createdByName, createdDate }], newest first */
export const getLsgHistory = async body => {
  const response = await apiClient.post(ApiConfig.GET_LSG_HISTORY, body);
  return response.data;
};

/** body: { lsgId, page, pageSize } → data: { stockpilling: [...], pagination } */
export const getLsgStockpilling = async body => {
  const response = await apiClient.post(ApiConfig.GET_LSG_STOCKPILLING, body);
  return response.data;
};

/** body: { FarmerId } → data: { "Bank Account 1", "Quantity 1", "Payment Detail 1" }; 404 when the farmer has no LSG */
export const getLsgFarmerBankAccounts = async body => {
  const response = await apiClient.post(ApiConfig.GET_LSG_FARMER_BANK_ACCOUNTS, body);
  return response.data;
};

// Secondary School Payment ticket page. Each returns the backend's { success, message, data } reply.

/** body: { spptTicketId } → data: { ticket, attachments: [{ attachmentId, title, relativePath, ... }] }; 404 when not found */
export const getSsptDetails = async body => {
  const response = await apiClient.post(ApiConfig.GET_SSPT_DETAILS, body);
  return response.data;
};

/** body: { spptTicketId, page, pageSize } → data: { rows: [...], pagination: { total, totalPages, ... } } */
export const getSsptElevatorDetails = async body => {
  const response = await apiClient.post(ApiConfig.GET_SSPT_ELEVATOR_DETAILS, body);
  return response.data;
};

/** body: { spptTicketId } → data: [{ historyId, Date, User, Field, Action }], oldest first */
export const getSsptHistory = async body => {
  const response = await apiClient.post(ApiConfig.GET_SSPT_HISTORY, body);
  return response.data;
};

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

/** body: { page, pageSize, sort, team, status, client, createdDateFrom, createdDateTo, globalSearch } → data: { tickets, pagination } */
export const getBillingTickets = async body => {
  const response = await apiClient.post(ApiConfig.GET_BILLING_TICKETS, body);
  return response.data;
};

/** body: the same filters as getBillingTickets (no page or sort) → data: { team, status, client } */
export const getBillingFilterOptions = async body => {
  const response = await apiClient.post(
    ApiConfig.GET_BILLING_FILTER_OPTIONS,
    body
  );
  return response.data;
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

/** body: { page, pageSize, sort, team, status, client, createdDateFrom, createdDateTo, globalSearch } → data: { tickets, pagination } */
export const getLsgTickets = async body => {
  const response = await apiClient.post(ApiConfig.GET_LSG_TICKETS, body);
  return response.data;
};

/** body: the same filters as getLsgTickets (no page or sort) → data: { team, status, client } */
export const getLsgFilterOptions = async body => {
  const response = await apiClient.post(
    ApiConfig.GET_LSG_FILTER_OPTIONS,
    body
  );
  return response.data;
};

// LSG ticket page. Each returns the backend's { success, message, data } reply.

/** body: { ticketId } → data: [{ lsgDetails, attachments: [{ s3RelativePath }] }] */
export const getLsgDetails = async body => {
  const response = await apiClient.post(ApiConfig.GET_LSG_DETAILS, body);
  return response.data;
};

/** body: { ticketId } → data: [{ historyId, action, createdByName, createdDate }], newest first */
export const getLsgHistory = async body => {
  const response = await apiClient.post(ApiConfig.GET_LSG_HISTORY, body);
  return response.data;
};

/** body: { ticketId, page, pageSize } → data: { stockpiling: [...], pagination } */
export const getLsgStockpilling = async body => {
  const response = await apiClient.post(ApiConfig.GET_LSG_STOCKPILLING, body);
  return response.data;
};

/** body: { FarmerId } → data: { "Bank Account 1", "Quantity 1", "Payment Detail 1" }; 404 when the farmer has no LSG */
export const getLsgFarmerBankAccounts = async body => {
  const response = await apiClient.post(
    ApiConfig.GET_LSG_FARMER_BANK_ACCOUNTS,
    body
  );
  return response.data;
};

// Payment Ticket Pending page. Each returns the backend's { success, message, data } reply.

/** body: { ticketId } → data: { ticketDetails, attachments: [{ attachmentId, relativePath, ... }] }; 404 when not found */
export const getPaymentTicketDetails = async body => {
  const response = await apiClient.post(
    ApiConfig.GET_PAYMENT_TICKET_DETAILS,
    body
  );
  return response.data;
};

/** body: { ticketId, page, pageSize } → data: { countryDetails: [{ id, ... }], pagination } */
export const getPaymentTicketCountryDetails = async body => {
  const response = await apiClient.post(
    ApiConfig.GET_PAYMENT_TICKET_COUNTRY_DETAILS,
    body
  );
  return response.data;
};

/** body: { ticketId } (the country details row id, not the payment ticket id) → data: { id, "Days Delay", ... }; 404 when not found */
export const getPendingPaymentDetails = async body => {
  const response = await apiClient.post(
    ApiConfig.GET_PENDING_PAYMENT_DETAILS,
    body
  );
  return response.data;
};

/** body: { ticketId } → data: [{ "Created Date", "Created By", "Action" }], newest first */
export const getPaymentTicketHistory = async body => {
  const response = await apiClient.post(
    ApiConfig.GET_PAYMENT_TICKET_HISTORY,
    body
  );
  return response.data;
};

export const getPaymentTickets = async body => {
  try {
    const response = await apiClient.post(ApiConfig.GET_PAYMENT_TICKETS, body);
    return response.data;
  } catch (error) {
    throw error;
  }
};

/** body: the same filters as getPaymentTickets (no page or sort) → data: { team: [...], status: [...], client: [...] } */
export const getPaymentTicketFilterOptions = async body => {
  try {
    const response = await apiClient.post(
      ApiConfig.GET_PAYMENT_TICKET_FILTER_OPTIONS,
      body
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

/** body: { page, pageSize, sort, team, status, client, adjustmentConcept, createdDateFrom, createdDateTo, globalSearch } → data: { tickets, pagination } */
export const getAdjustments = async body => {
  try {
    const response = await apiClient.post(ApiConfig.GET_ADJUSTMENTS, body);
    return response.data;
  } catch (error) {
    throw error;
  }
};

/** body: the same filters as getAdjustments (no page or sort) → data: { team, status, client, adjustmentConcept } */
export const getAdjustmentFilterOptions = async body => {
  try {
    const response = await apiClient.post(
      ApiConfig.GET_ADJUSTMENT_FILTER_OPTIONS,
      body
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

/** body: { page, pageSize, sort, team, status, beneficiary, createdDateFrom, createdDateTo, globalSearch } → data: { tickets, pagination } */
export const getSecondarySchoolPayments = async body => {
  try {
    const response = await apiClient.post(
      ApiConfig.GET_SECONDARY_SCHOOL_PAYMENTS,
      body
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

/** body: the same filters as getSecondarySchoolPayments (no page or sort) → data: { team, status, beneficiary } */
export const getSecondarySchoolPaymentFilterOptions = async body => {
  try {
    const response = await apiClient.post(
      ApiConfig.GET_SECONDARY_SCHOOL_PAYMENT_FILTER_OPTIONS,
      body
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getSsptDetails = async body => {
  const response = await apiClient.post(ApiConfig.GET_SSPT_DETAILS, body);
  return response.data;
};

/** body: { ticketId, page, pageSize } → data: { rows: [...], pagination: { total, totalPages, ... } } */
export const getSsptElevatorDetails = async body => {
  const response = await apiClient.post(
    ApiConfig.GET_SSPT_ELEVATOR_DETAILS,
    body
  );
  return response.data;
};

/** body: { ticketId } → data: [{ historyId, Date, User, Field, Action }], newest first */
export const getSsptHistory = async body => {
  const response = await apiClient.post(ApiConfig.GET_SSPT_HISTORY, body);
  return response.data;
};

// Adjustment ticket page. Each returns the backend's { success, message, data } reply.

/** body: { ticketId } → data: { ticketDetails, attachmentDetails }; 404 when not found */
export const getAdjustmentDetails = async body => {
  const response = await apiClient.post(ApiConfig.GET_ADJUSTMENT_DETAILS, body);
  return response.data;
};

/** body: { ticketId, page, pageSize } → data: { countryDetails, pagination } (rows have no id) */
export const getAdjustmentCountryDetails = async body => {
  const response = await apiClient.post(
    ApiConfig.GET_ADJUSTMENT_COUNTRY_DETAILS,
    body
  );
  return response.data;
};

/** body: { ticketId } → data: { bankAccountDetails: { bankAccount, amount, paymentDetail } } */
export const getAdjustmentBankAccount = async body => {
  const response = await apiClient.post(
    ApiConfig.GET_ADJUSTMENT_BANK_ACCOUNT,
    body
  );
  return response.data;
};

/** body: { ticketId } → data: { history: [{ createdDate, createdByName, action }] }, newest first */
export const getAdjustmentHistory = async body => {
  const response = await apiClient.post(ApiConfig.GET_ADJUSTMENT_HISTORY, body);
  return response.data;
};

// Daily Action Entries. Each returns the backend's { success, message, data } reply.

/** body: { page, pageSize, sort, team, status, subsidiary, createdDateFrom, createdDateTo, globalSearch } → data: { tickets, pagination } */
export const getDailyActionTickets = async body => {
  const response = await apiClient.post(
    ApiConfig.GET_DAILY_ACTION_TICKETS,
    body
  );
  return response.data;
};

/** body: the same filters as getDailyActionTickets (no page or sort) → data: { team, status, subsidiary } */
export const getDailyActionFilterOptions = async body => {
  const response = await apiClient.post(
    ApiConfig.GET_DAILY_ACTION_FILTER_OPTIONS,
    body
  );
  return response.data;
};

/** body: { ticketId } → data: { ticket, attachments }; 404 when not found */
export const getDailyActionDetails = async body => {
  const response = await apiClient.post(
    ApiConfig.GET_DAILY_ACTION_DETAILS,
    body
  );
  return response.data;
};

/** body: { ticketId, page, pageSize } → data: { authorizationSalesOutstanding, pagination } */
export const getAuthorizationSalesOutstanding = async body => {
  const response = await apiClient.post(
    ApiConfig.GET_AUTHORIZATION_SALES_OUTSTANDING,
    body
  );
  return response.data;
};

/** body: { ticketId, page, pageSize } → data: { balanceProducer, pagination } */
export const getBalanceProducer = async body => {
  const response = await apiClient.post(ApiConfig.GET_BALANCE_PRODUCER, body);
  return response.data;
};

/** body: { ticketId, page, pageSize } → data: { servicesPendingBills, pagination } */
export const getServicesPendingBills = async body => {
  const response = await apiClient.post(
    ApiConfig.GET_SERVICES_PENDING_BILLS,
    body
  );
  return response.data;
};

/** body: { ticketId, page, pageSize } → data: { billPendingFreights, pagination } */
export const getBillPendingFreights = async body => {
  const response = await apiClient.post(
    ApiConfig.GET_BILL_PENDING_FREIGHTS,
    body
  );
  return response.data;
};

/** body: { ticketId, page, pageSize } → data: { unsoldStocks, pagination } */
export const getUnsoldStocks = async body => {
  const response = await apiClient.post(ApiConfig.GET_UNSOLD_STOCKS, body);
  return response.data;
};

/** body: { ticketId } → data: { history: [{ createdDate, createdByName, action }] }, newest first */
export const getDailyActionHistory = async body => {
  const response = await apiClient.post(
    ApiConfig.GET_DAILY_ACTION_HISTORY,
    body
  );
  return response.data;
};

// AF Payment. Each returns the backend's { success, message, data } reply.

/** body: { page, pageSize, sort, team, status, client, createdDateFrom, createdDateTo, globalSearch } → data: { tickets, pagination } */
export const getAfPayments = async body => {
  const response = await apiClient.post(ApiConfig.GET_AF_PAYMENTS, body);
  return response.data;
};

/** body: the same filters as getAfPayments (no page or sort) → data: { team, status, client } */
export const getAfPaymentFilterOptions = async body => {
  const response = await apiClient.post(
    ApiConfig.GET_AF_PAYMENT_FILTER_OPTIONS,
    body
  );
  return response.data;
};

/** body: { ticketId } → data: { ticketDetails, attachmentDetails }; 404 when not found */
export const getAfPaymentDetails = async body => {
  const response = await apiClient.post(ApiConfig.GET_AF_PAYMENT_DETAILS, body);
  return response.data;
};

/** body: { ticketId, page, pageSize } → data: { stockpilingDetails, pagination } */
export const getAfPaymentStockpiling = async body => {
  const response = await apiClient.post(
    ApiConfig.GET_AF_PAYMENT_STOCKPILING,
    body
  );
  return response.data;
};

/** body: { ticketId } → data: { bankAccountDetails: { bankAccount, quantity, paymentDetail } } */
export const getAfPaymentBankAccount = async body => {
  const response = await apiClient.post(
    ApiConfig.GET_AF_PAYMENT_BANK_ACCOUNT,
    body
  );
  return response.data;
};

/** body: { ticketId } → data: { history: [{ createdDate, createdByName, action }] }, newest first */
export const getAfPaymentHistory = async body => {
  const response = await apiClient.post(ApiConfig.GET_AF_PAYMENT_HISTORY, body);
  return response.data;
};

// RT. Each returns the backend's { success, message, data } reply.

/** body: { page, pageSize, sort, team, status, client, createdDateFrom, createdDateTo, globalSearch } → data: { tickets, pagination } */
export const getRtTickets = async body => {
  const response = await apiClient.post(ApiConfig.GET_RT_TICKETS, body);
  return response.data;
};

/** body: the same filters as getRtTickets (no page or sort) → data: { team, status, client } */
export const getRtFilterOptions = async body => {
  const response = await apiClient.post(ApiConfig.GET_RT_FILTER_OPTIONS, body);
  return response.data;
};

/** body: { ticketId } → data: { ticketDetails, attachmentDetails }; 404 when not found */
export const getRtDetails = async body => {
  const response = await apiClient.post(ApiConfig.GET_RT_DETAILS, body);
  return response.data;
};

/** body: { ticketId } → data: { history: [{ createdDate, createdByName, action }] }, newest first */
export const getRtHistory = async body => {
  const response = await apiClient.post(ApiConfig.GET_RT_HISTORY, body);
  return response.data;
};

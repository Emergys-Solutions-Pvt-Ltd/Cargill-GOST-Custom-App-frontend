import { createBrowserRouter, Navigate } from "react-router-dom";
import ProtectedRoutes from "./components/ProtectedRoutes";
import MainLayout from "./pages/MainLayout";
import Login from "./pages/Login";
import UnAuthorized from "./pages/UnAuthorized";
import AdminHome from "./pages/admin/AdminHome";
import UserHome from "./pages/user/UserHome";
import StatusBadges from "./pages/user/StatusBadges";
import RequestDetails from "./pages/user/RequestDetails";
import SecondarySchoolPayment from "./pages/user/SecondarySchoolPayment";
import SecondarySchoolRequestDetails from "./pages/user/SecondarySchoolRequestDetails";
import DailyActionEntries from "./pages/user/DailyActionEntries";
import PaymentTicketPending from "./pages/user/PaymentTicketPending";
import Billing from "./pages/user/Billing";
import InDevelopment from "./pages/InDevelopment";
import { BILLING_DETAILS_SEGMENT } from "./constants/navigation";

export const routes = createBrowserRouter([
  { path: "/login", element: <Login /> },

  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <Navigate to="/login" replace /> },
      { path: "badges", element: <StatusBadges /> },
      {
        element: <ProtectedRoutes roles={["admin"]} />,
        children: [{ path: "adminProtected", element: <AdminHome /> }],
      },
      {
        element: <ProtectedRoutes roles={["user"]} />,
        children: [{ path: "user", element: <UserHome /> }],
      },
      {
        path: "secondary-school-payment-ticket",
        children: [
          { index: true, element: <SecondarySchoolPayment /> },
          { path: "request-details/:ticketId", element: <SecondarySchoolRequestDetails /> },
        ],
      },
      {
        path: "daily-action-entries",
        children: [
          { index: true, element: <DailyActionEntries /> },
          { path: "request-details/:ticketId", element: <RequestDetails /> },
        ],
      },
      {
        path: "payment-ticket-pending",
        children: [
          { index: true, element: <PaymentTicketPending /> },
          { path: "request-details/:ticketId", element: <RequestDetails /> },
        ],
      },
      {
        path: 'billing',
        children: [
          { index: true, element: <Billing /> },
          { path: 'request-details/:ticketId', element: <RequestDetails hasBillingHistory /> },
          // Billing Details sub-tab shows the same billing ticket details
          { path: `request-details/:ticketId/${BILLING_DETAILS_SEGMENT}`, element: <RequestDetails hasBillingHistory /> },
        ],
      },
      { path: 'lsg', element: <InDevelopment /> },
      { path: 'adjustments', element: <InDevelopment /> },
      { path: 'af-payment', element: <InDevelopment /> },
      { path: 'rt', element: <InDevelopment /> },
      {
        path: "admin",
        element: <AdminHome />,
      }
    ],
  },
  { path: "*", element: <Navigate to="/" replace /> },
]);

import { createBrowserRouter, Navigate } from "react-router-dom";
import ProtectedRoutes from "./components/ProtectedRoutes";
import MainLayout from "./pages/MainLayout";
import Login from "./pages/Login";
import AdminHome from "./pages/admin/AdminHome";
import UserHome from "./pages/user/UserHome";
import StatusBadges from "./pages/user/StatusBadges";
import RequestDetails from "./pages/user/RequestDetails";
import SecondarySchoolPayment from "./pages/user/SecondarySchoolPayment";
import SecondarySchoolRequestDetails from "./pages/user/SecondarySchoolRequestDetails";
import DailyActionEntries from "./pages/user/DailyActionEntries";
import PaymentTicketPending from "./pages/user/PaymentTicketPending";
import PaymentTicketRequestDetails from "./pages/user/PaymentTicketRequestDetails";
import Billing from "./pages/user/Billing";
import LsgRequestDetails from "./pages/user/LsgRequestDetails";
import Lsg from "./pages/user/Lsg";
import Adjustments from "./pages/user/Adjustments";
import AfPayment from "./pages/user/AfPayment";
import Rt from "./pages/user/Rt";
import BillingRequestDetails from "./pages/user/BillingRequestDetails";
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
          { path: "request-details/:ticketId", element: <PaymentTicketRequestDetails /> },
        ],
      },
      {
        path: 'billing',
        children: [
          { index: true, element: <Billing /> },
          { path: 'request-details/:ticketId', element: <BillingRequestDetails /> },
          // Billing Details sub-tab shows the same billing ticket details
          { path: `request-details/:ticketId/${BILLING_DETAILS_SEGMENT}`, element: <BillingRequestDetails /> },
        ],
      },
      {
        path: 'lsg',
        children: [
          { index: true, element: <Lsg /> },
          { path: 'request-details/:ticketId', element: <LsgRequestDetails /> },
        ],
      },
     {
        path: 'adjustments',
        children: [
          { index: true, element: <Adjustments /> },
          { path: 'request-details/:ticketId', element: <RequestDetails /> },
        ],
      },
      {
        path: 'af-payment',
        children: [
          { index: true, element: <AfPayment /> },
          { path: 'request-details/:ticketId', element: <RequestDetails /> },
        ],
      },
      {
        path: 'rt',
        children: [
          { index: true, element: <Rt /> },
          { path: 'request-details/:ticketId', element: <RequestDetails /> },
        ],
      },
      {
        path: "admin",
        element: <AdminHome />,
      }
    ],
  },
  { path: "*", element: <Navigate to="/" replace /> },
]);

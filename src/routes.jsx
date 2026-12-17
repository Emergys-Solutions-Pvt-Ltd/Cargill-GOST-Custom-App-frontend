import { lazy, Suspense } from "react";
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

// Each page is its own chunk, downloaded the first time its route is opened
const Login = lazy(() => import("./pages/Login"));
const AdminHome = lazy(() => import("./pages/admin/AdminHome"));
const UserHome = lazy(() => import("./pages/user/UserHome"));
const StatusBadges = lazy(() => import("./pages/user/StatusBadges"));
const RequestDetails = lazy(() => import("./pages/user/RequestDetails"));
const SecondarySchoolPayment = lazy(() => import("./pages/user/SecondarySchoolPayment"));
const DailyActionEntries = lazy(() => import("./pages/user/DailyActionEntries"));
const PaymentTicketPending = lazy(() => import("./pages/user/PaymentTicketPending"));
const PaymentTicketRequestDetails = lazy(() => import("./pages/user/PaymentTicketRequestDetails"));
const Billing = lazy(() => import("./pages/user/Billing"));
const BillingRequestDetails = lazy(() => import("./pages/user/BillingRequestDetails"));
const Lsg = lazy(() => import("./pages/user/Lsg"));
const LsgRequestDetails = lazy(() => import("./pages/user/LsgRequestDetails"));
const Adjustment = lazy(() => import("./pages/user/Adjustment"));
const InDevelopment = lazy(() => import("./pages/InDevelopment"));

export const routes = createBrowserRouter([
  // Login sits outside MainLayout, so it has its own Suspense
  {
    path: "/login",
    element: (
      <Suspense fallback={null}>
        <Login />
      </Suspense>
    ),
  },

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
          { index: true, element: <Adjustment /> },
          { path: 'request-details/:ticketId', element: <RequestDetails /> },
        ],
      },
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

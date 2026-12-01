import { createBrowserRouter, Navigate } from "react-router-dom";
import ProtectedRoutes from "./components/ProtectedRoutes";
import MainLayout from "./pages/MainLayout";
import Login from "./pages/Login";
import Unauthorized from "./pages/Unauthorized";
import AdminHome from "./pages/admin/AdminHome";
import UserHome from "./pages/user/UserHome";
import StatusBadges from "./pages/user/StatusBadges";
import RequestDetails from "./pages/user/RequestDetails";
import SecondarySchoolPayment from "./pages/user/SecondarySchoolPayment";

export const routes = createBrowserRouter([
  { path: "/login", element: <Login /> },
  { path: "/unauthorized", element: <Unauthorized /> },
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <Navigate to="/login" replace /> },
      { path: 'badges', element: <StatusBadges /> },
      {
        element: <ProtectedRoutes roles={['admin']} />,
        children: [{ path: 'admin', element: <AdminHome /> }]
      },
      {
        element: <ProtectedRoutes roles={["user"]} />,
        children: [{ path: "user", element: <UserHome /> }],
      },
      {
        path: "/",
        children: [
          { path: "/request-details/:ticketId?", element: <RequestDetails /> }
        ],
      },
      {
        path: "/",
        children: [
          { path: "/secondary-school-payment-ticket", element: <SecondarySchoolPayment /> }
        ],
      },
    ],
  },
  { path: '*', element: <Navigate to="/" replace /> }
]);

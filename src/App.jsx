import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, AuthContext } from './context/AuthContext';
import { LanguageProvider } from './context/LanguageContext';

// Layouts & Guards
import GlobalLayout from './components/GlobalLayout';
import AuthRoute from './components/AuthRoute';
import ModuleLayout from './components/ModuleLayout';

// Pages
import Login from './pages/Login';
import TicketList from './pages/tickets/TicketList';
import TicketDetail from './pages/tickets/TicketDetail';
import TicketHistory from './pages/tickets/TicketHistory';
import Users from './pages/settings/Users';
import { MODULES } from './utils/appHelper';

const SmartRedirect = () => {
  const { user, getDefaultRoute } = React.useContext(AuthContext);
  return <Navigate to={getDefaultRoute(user)} replace />;
};

function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <Router>
          <Routes>
            <Route path="/login" element={<Login />} />

            {/* Protected Routes */}
            <Route
              path="/"
              element={
                <AuthRoute>
                  <GlobalLayout />
                </AuthRoute>
              }
            >
              <Route index element={<SmartRedirect />} />

              {/*
                Ticket modules (Daily Action Ticket, Secondary School Payment Ticket, ... RT):
                  tickets                     Landing Page: list and search
                  tickets/:ticketId           Detail Page: the module's fields and collapsible tables
                                              (Pending Payment, Balance Producer, Attach File, ...)
                  tickets/:ticketId/history   History
                Screens per module: src/config/modules.js
              */}
              {MODULES.map((ticketModule) => (
                <Route
                  key={ticketModule.id}
                  path={`modules/${ticketModule.id}`}
                  element={<AuthRoute requireApp={ticketModule.id}><ModuleLayout /></AuthRoute>}
                >
                  <Route index element={<Navigate to="tickets" replace />} />
                  <Route path="tickets" element={<TicketList />} />
                  <Route path="tickets/:ticketId" element={<TicketDetail />} />
                  <Route path="tickets/:ticketId/history" element={<TicketHistory />} />
                </Route>
              ))}

              {/* Admin Portal (admin role required): add / remove / update users */}
              <Route path="settings" element={<AuthRoute requireAdmin={true} />}>
                <Route index element={<Navigate to="users" replace />} />
                <Route path="users" element={<Users />} />
              </Route>
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Router>
      </AuthProvider>
    </LanguageProvider>
  );
}

export default App;

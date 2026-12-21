import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import ErrorBoundary from "./components/Error/ErrorBoundary.jsx";
import { LanguageProvider } from "./context/LanguageContext.jsx";
import { AuthProvider } from "./context/AuthContext.jsx";
import Toaster from "./components/common/Toaster.jsx";
import { colors } from "./constants/colors";
import { initializeSso } from "./services/sso.service";

// Expose the color constants as CSS variables for the Tailwind / shadcn theme
Object.entries(colors).forEach(([name, value]) =>
  document.documentElement.style.setProperty(`--${name}`, value),
);


const renderApp = () =>
  createRoot(document.getElementById("root")).render(
    // <StrictMode>
      <LanguageProvider>
        <ErrorBoundary>
            <AuthProvider>
              <App />
              <Toaster />
            </AuthProvider>
        </ErrorBoundary>
      </LanguageProvider>
    // </StrictMode>,
  );

// SSO starts first so the Microsoft sign-in response is read before the router starts; the app renders either way
initializeSso()
  .catch((error) => console.error("[SSO] Sign-in failed:", error))
  .finally(renderApp);

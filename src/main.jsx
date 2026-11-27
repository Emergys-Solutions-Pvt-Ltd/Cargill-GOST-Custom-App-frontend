import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ToastContainer } from "react-toastify";
import "./index.css";
import App from "./App.jsx";
import ErrorBoundary from "./components/Error/ErrorBoundary.jsx";
import { LanguageProvider } from "./context/LanguageContext.jsx";
import { AuthProvider } from "./context/AuthContext.jsx";
import { colors } from "./constants/colors";

// Expose the color constants as CSS variables for the Tailwind / shadcn theme
Object.entries(colors).forEach(([name, value]) =>
  document.documentElement.style.setProperty(`--${name}`, value),
);


createRoot(document.getElementById("root")).render(
  <StrictMode>
    <LanguageProvider>
      <ErrorBoundary>
          <AuthProvider>
            <App />
            <ToastContainer />
          </AuthProvider>
      </ErrorBoundary>
    </LanguageProvider>
  </StrictMode>,
);

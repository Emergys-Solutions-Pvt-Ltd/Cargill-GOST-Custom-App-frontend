import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import ErrorBoundary from "./components/Error/ErrorBoundary.jsx";
import { LanguageProvider } from "./context/LanguageContext.jsx";
import { AuthProvider } from "./context/AuthContext.jsx";
import Toaster from "./components/common/Toaster.jsx";
import { colors } from "./constants/colors";

// Expose the color constants as CSS variables for the Tailwind / shadcn theme
Object.entries(colors).forEach(([name, value]) =>
  document.documentElement.style.setProperty(`--${name}`, value),
);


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

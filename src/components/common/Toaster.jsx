import { Slide, ToastContainer } from 'react-toastify/unstyled';
import 'react-toastify/ReactToastify.css';

// Passed as a function so it replaces react-toastify's default toast classes (a plain string would keep them)
const getToastClassName = () =>
  'relative mb-4 flex h-8 min-w-62.75 cursor-default items-center justify-center whitespace-nowrap rounded-lg bg-toast px-4 text-toast-foreground shadow-toast';

/**
 * Toast container mounted once in main.jsx: a dark pill at the top centre, 22px below the header (position set in
 * index.css). Closes after 3 seconds, pauses on hover, slides in, and has no icon, close button or progress bar.
 * Show messages with showToast().
 */
const Toaster = () => (
  <ToastContainer
    position="top-center"
    autoClose={3000}
    hideProgressBar
    closeButton={false}
    icon={false}
    pauseOnHover
    transition={Slide}
    toastClassName={getToastClassName}
  />
);

export default Toaster;

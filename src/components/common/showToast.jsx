import { toast } from 'react-toastify/unstyled';
import Typography from './Typography';

/** Shows an already-translated message in the toast pill; success and error messages look the same. */
const showToast = (message) =>
  toast(
    <Typography as="span" variant="toastMessage">
      {message}
    </Typography>,
  );

export default showToast;

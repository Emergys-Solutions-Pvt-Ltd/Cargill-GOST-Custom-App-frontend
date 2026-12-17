/** First letter of the first and last word of a name, upper-cased ("Julio Rossie" → "JR"). */
export const getInitials = (name = '') => {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return '';
  const firstInitial = words[0][0];
  const lastInitial = words.length > 1 ? words[words.length - 1][0] : '';
  return `${firstInitial}${lastInitial}`.toUpperCase();
};

// The backend sends only English text for user API errors, so map its known messages to locale keys
const USER_ERROR_MESSAGE_KEYS = {
  'A user with this email already exists.': 'emailAlreadyExists',
  'User name already exists.': 'userNameAlreadyExists',
  'User not found.': 'userNotFound',
  'None of the selected users exist.': 'userNotFound',
  'You cannot delete your own account.': 'cannotDeleteOwnAccount',
  'At least one sysadmin must remain. Nothing was deleted.': 'lastAdminMustRemain',
  'At least one sysadmin must remain. The role was not changed.': 'lastAdminMustRemain',
};

/** Locale key for a failed users API call; invalid details (422) and unknown errors get general messages. */
export const getUserErrorKey = (error) => {
  if (error.response?.status === 422) return 'invalidUserDetails';
  return USER_ERROR_MESSAGE_KEYS[error.response?.data?.message] ?? 'somethingWentWrong';
};

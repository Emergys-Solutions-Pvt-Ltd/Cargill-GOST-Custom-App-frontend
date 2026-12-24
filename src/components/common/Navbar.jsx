import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { LanguageContext } from '@/context/LanguageContext';
import { AuthContext } from '@/context/AuthContext';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { LogoutIcon } from '@/components/icons';
import { getInitials } from '@/utils/userUtils';
import { cn } from '@/lib/utils';
import cargillLogo from '@/assets/cargill_logo.svg';
import Typography from './Typography';
import Divider from './Divider';
import LanguageSwitch from './LanguageSwitch';

// roleName from verify-access is the role code: 'sysadmin' or 'user'
const ADMIN_ROLE = 'sysadmin';

/**
 * Top bar: Cargill logo on the left; on the right the EN / ES language switch and
 * the profile (avatar, name, role), which opens a Logout menu.
 */
const Navbar = () => {
  const { t } = useContext(LanguageContext);
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  // The signed-in user saved in localStorage ('user') at login
  const { userName: name = '', roleName: role = '' } = user ?? {};
  const isAdminUser = role.toLowerCase() === ADMIN_ROLE;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-20 flex min-h-14.5 w-full items-center justify-between border-b border-border bg-card px-4 ">
      <img src={cargillLogo} alt={t('cargillLogo')} className="h-8 w-auto" />

      <div className="flex items-center gap-5">
        <LanguageSwitch />
        <Divider orientation="vertical" className="h-[33px] bg-input" />
        <Popover>
          <PopoverTrigger asChild>
            <button
              type="button"
              className="flex h-8 w-[123px] items-center gap-2.5 rounded-[4px] text-left outline-none focus-visible:ring-2 focus-visible:ring-ring/25"
            >
              <span
                className={cn(
                  'flex size-8 shrink-0 items-center justify-center rounded-[16px] text-primary-foreground',
                  isAdminUser ? 'bg-avatar-admin' : 'bg-avatar-user',
                )}
              >
                <Typography variant="avatarInitials">{getInitials(name)}</Typography>
              </span>
              <span className="flex min-w-0 flex-col gap-1">
                <Typography variant="userName" className="truncate text-heading">
                  {name}
                </Typography>
                <Typography variant="userRole" className="truncate text-muted-foreground">
                  {role}
                </Typography>
              </span>
            </button>
          </PopoverTrigger>
          <PopoverContent
            align="end"
            className="w-[160px] overflow-hidden rounded-[8px] border-0 p-0 shadow-[0_0_12px_0] shadow-foreground/15"
          >
            <button
              type="button"
              onClick={handleLogout}
              className="flex h-9 w-full items-center gap-2.5 px-4 text-foreground outline-none hover:bg-secondary focus-visible:bg-secondary [&_svg]:size-5"
            >
              <LogoutIcon />
              <Typography variant="labelControl">{t('logout')}</Typography>
            </button>
          </PopoverContent>
        </Popover>
      </div>
    </header>
  );
};

export default Navbar;

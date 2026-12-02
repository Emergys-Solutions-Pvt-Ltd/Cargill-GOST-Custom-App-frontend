import { useContext } from 'react';
import { cn } from '@/lib/utils';
import { LanguageContext } from '@/context/LanguageContext';
import { CloseIcon } from '@/components/icons';
import Typography from './Typography';

// primary = top tab row; secondary = tinted sub-tab row under a ticket tab (e.g. Billing Details)
const VARIANT_STYLES = {
  primary: {
    nav: 'border-b border-border bg-card',
    tab: 'border-r border-border',
    active: 'bg-primary/10',
    inactive: 'bg-card hover:bg-muted',
  },
  secondary: {
    nav: 'bg-primary/5',
    tab: 'border-y border-r border-grey-icon first:border-l',
    active: 'border-b-primary text-primary',
    inactive: 'bg-card hover:bg-muted',
  },
};

/**
 * Row of page tabs. `tabs`: [{ id, label, icon, closable }]; a tab with an `icon` shows only the icon
 * (`label` becomes its aria-label). The tab whose id equals `activeTabId` is highlighted; clicking a tab
 * calls `onTabChange(id)`, and closable tabs show an × that calls `onTabClose(id)`.
 */
const RequestTabsNav = ({ tabs, activeTabId, onTabChange, onTabClose, variant = 'primary', className }) => {
  const { t } = useContext(LanguageContext);
  const styles = VARIANT_STYLES[variant];

  return (
    <nav role="tablist" className={cn('flex items-start', styles.nav, className)}>
      {tabs.map((tab) => {
        const isActive = tab.id === activeTabId;
        return (
          <div
            key={tab.id}
            className={cn(
              'flex items-center gap-1 py-2 text-foreground',
              tab.icon ? 'px-2.5' : 'px-5',
              styles.tab,
              isActive ? styles.active : styles.inactive,
            )}
          >
            <button
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={tab.icon ? tab.label : undefined}
              onClick={() => onTabChange?.(tab.id)}
              className="flex cursor-pointer items-center whitespace-nowrap outline-none focus-visible:underline"
            >
              {tab.icon ?? (
                <Typography variant={isActive ? 'tabLabelActive' : 'tabLabel'}>{tab.label}</Typography>
              )}
            </button>
            {tab.closable && (
              <button
                type="button"
                aria-label={t('close')}
                onClick={() => onTabClose?.(tab.id)}
                className="flex cursor-pointer items-center outline-none focus-visible:ring-2 focus-visible:ring-ring/25"
              >
                <CloseIcon className="size-3" />
              </button>
            )}
          </div>
        );
      })}
    </nav>
  );
};

export default RequestTabsNav;

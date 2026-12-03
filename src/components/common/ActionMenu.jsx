import { useContext, useState } from 'react';
import { LanguageContext } from '@/context/LanguageContext';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { MoreVertIcon } from '@/components/icons';
import { cn } from '@/lib/utils';
import Button from './Button';
import Typography from './Typography';

/**
 * ⋮ button that opens a small menu (e.g. a table row's Edit / Delete).
 * `items`: [{ id, label, icon, onClick, isDestructive }]; destructive items are red. Clicking an item closes the menu.
 */
const ActionMenu = ({ items }) => {
  const { t } = useContext(LanguageContext);
  const [isOpen, setIsOpen] = useState(false);

  const handleItemClick = (item) => {
    setIsOpen(false);
    item.onClick?.();
  };

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <Button
          icon={<MoreVertIcon />}
          variant="outline"
          color="cancel"
          aria-label={t('moreActions')}
          className="size-8 gap-0 border-transparent p-0 text-muted-foreground"
        />
      </PopoverTrigger>
      <PopoverContent align="end" className="w-31.25 overflow-hidden rounded-md border-0 py-1 shadow-menu shadow-foreground/15">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => handleItemClick(item)}
            className={cn(
              'flex h-9 w-full cursor-pointer items-center gap-2.5 border-border px-4 outline-none not-first:border-t hover:bg-secondary focus-visible:bg-secondary [&_svg]:size-4.5',
              item.isDestructive ? 'text-destructive' : 'text-foreground [&_svg]:text-muted-foreground',
            )}
          >
            {item.icon}
            <Typography variant="body">{item.label}</Typography>
          </button>
        ))}
      </PopoverContent>
    </Popover>
  );
};

export default ActionMenu;

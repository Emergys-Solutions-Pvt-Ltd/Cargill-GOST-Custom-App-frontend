import { useContext } from 'react';
import { CloseIcon } from '@/components/icons';
import { LanguageContext } from '@/context/LanguageContext';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle
} from '@/components/ui/dialog';
import Button from './Button';
import Typography from './Typography';

// md = Figma size (fixed 620 x 520px); sm = confirmations; lg = wide read-only content (e.g. email preview);
// xl = history pop-up (fixed 866 x 555px)
const SIZE_CLASSES = {
  sm: 'w-105',
  md: 'h-130 w-155',
  lg: 'w-190',
  xl: 'h-139 w-216.5'
};

/**
 * Centered modal: title (+ optional `description` below it) and close in the header, `children` in a
 * scrolling body, and a footer with Cancel + confirm button (only when `onConfirm` is given) or a single
 * Close button (when `hasCloseFooter`). Closes on X, Cancel/Close or Escape, not on a background click.
 */
const Modal = ({
  open,
  onOpenChange,
  title,
  description,
  subtitle,
  size = 'md',
  confirmLabel,
  onConfirm,
  isConfirmDisabled = false,
  isDestructive = false,
  hasCloseFooter = false,
  footer,
  children
}) => {
  console.log(open, 'Modal open state  ');
  const { t } = useContext(LanguageContext);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        aria-describedby={undefined}
        onOpenAutoFocus={event => event.preventDefault()}
        onInteractOutside={event => event.preventDefault()}
        className={`flex max-h-[calc(100svh-2rem)] flex-col gap-0 rounded-lg bg-card p-0 shadow-lg ring-0 sm:max-w-[calc(100%-2rem)] ${SIZE_CLASSES[size]}`}>
        <div className="flex items-center justify-between gap-6 border-b border-border px-6 py-4">
          <div className="flex min-w-0 flex-col gap-2.5">
            <DialogTitle className="text-heading">
              <Typography as="span" variant="sectionHeading">
                {title}
              </Typography>
            </DialogTitle>
            {description}
          </div>
          <DialogClose asChild>
            <Button
              icon={<CloseIcon />}
              variant="outline"
              color="cancel"
              aria-label={t('close')}
              className="size-8 gap-0 border-transparent p-0 text-muted-foreground"
            />
          </DialogClose>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">{children}</div>

        {(footer || onConfirm) && (
          <div className="flex justify-end gap-3 border-t border-border px-6 py-4">
            {footer ?? (
              <>
                <DialogClose asChild>
                  <Button
                    text={t('cancel')}
                    color="disabled"
                    className="min-w-24"
                  />
                </DialogClose>
                <Button
                  text={confirmLabel ?? t('add')}
                  color={isDestructive ? 'delete' : 'success'}
                  className="min-w-24"
                  onClick={onConfirm}
                  disabled={isConfirmDisabled}
                />
              </>
            )}
          </div>
        )}

        {hasCloseFooter && (
          <div className="flex justify-end border-t border-border px-6 py-4">
            <DialogClose asChild>
              <Button text={t('close')} className="min-w-27" />
            </DialogClose>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default Modal;
